import { createHash, timingSafeEqual } from 'node:crypto';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { rateLimit } from 'express-rate-limit';
import { findOwnerCredential, provisionOwnerCredential } from './ownerCredentials.js';

const WEB_ORIGIN = 'https://www.heavixtech.com';
const ISSUER = 'heavixtech-admin-api';
const AUDIENCE = 'heavixtech-admin';
const SESSION_SECONDS = 15 * 60;
const SIGNING_ALGORITHM = 'HS256';
const SETUP_MAX_WINDOW_MS = 30 * 60 * 1000;
const HASH_FORMAT = /^\$2[ab]\$(?:12|13|14)\$[./A-Za-z0-9]{53}$/;

function configuration() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const keyString = process.env.ADMIN_JWT_SECRET;
  if (!email || email.length > 254 || !email.includes('@')
      || !/^[A-Za-z0-9_-]{43,128}$/.test(keyString ?? '')) return null;
  const key = Buffer.from(keyString, 'base64url');
  if (key.length < 32 || key.toString('base64url') !== keyString) return null;
  return { email, key };
}

function setupAuthorized(token, key) {
  const hash = process.env.ADMIN_SETUP_TOKEN_HASH;
  const expiry = process.env.ADMIN_SETUP_EXPIRES_AT;
  if (!/^[a-f0-9]{64}$/.test(hash ?? '')
      || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{3})?Z$/.test(expiry ?? '')
      || typeof token !== 'string' || !/^[A-Za-z0-9_-]{43}$/.test(token)) return false;
  const expiresAt = Date.parse(expiry);
  const duration = expiresAt - Date.now();
  if (!Number.isFinite(duration) || duration <= 0 || duration > SETUP_MAX_WINDOW_MS) return false;
  const bytes = Buffer.from(token, 'base64url');
  if (bytes.length !== 32 || bytes.toString('base64url') !== token) return false;
  const digest = createHash('sha256').update(bytes).digest();
  // Enforce independent setup-token and signing-key material.
  if (timingSafeEqual(digest, createHash('sha256').update(key).digest())) return false;
  return timingSafeEqual(digest, Buffer.from(hash, 'hex'));
}

const unavailable = (res) => res.status(503).json({ message: 'Admin sign-in is temporarily unavailable.' });
const invalidLogin = (res) => res.status(401).json({ message: 'Invalid email or password.' });
const invalidSetup = (res) => res.status(401).json({ message: 'This setup link is not available.' });
const unauthorized = (res) => res.status(401).json({ message: 'Administrator sign-in required.' });

function authRequest(req, res, next) {
  res.set('Cache-Control', 'no-store');
  if (req.get('Origin') !== WEB_ORIGIN || !req.is('application/json')) return unauthorized(res);
  return next();
}

function limit(key, count) {
  return rateLimit({
    windowMs: 5 * 60 * 1000,
    limit: count,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    keyGenerator: () => key,
    message: { message: 'Too many attempts. Try again in a few minutes.' },
  });
}

export const adminLoginGuard = [authRequest, limit('admin-login', 20)];
export const adminSetupGuard = [authRequest, limit('admin-setup', 12)];

function issueSession(res, config, status = 200) {
  const token = jwt.sign({}, config.key, {
    algorithm: SIGNING_ALGORITHM, issuer: ISSUER, audience: AUDIENCE,
    subject: config.email, expiresIn: SESSION_SECONDS,
  });
  return res.status(status).json({ success: true, token, expiresAt: jwt.decode(token).exp * 1000, user: { email: config.email } });
}

export async function adminSetup(req, res) {
  const config = configuration();
  const { setupToken, password } = req.body ?? {};
  if (!config || !setupAuthorized(setupToken, config.key)) return invalidSetup(res);
  if (typeof password !== 'string' || Array.from(password).length < 16 || Buffer.byteLength(password, 'utf8') > 72) {
    return res.status(400).json({ message: 'Use a password of 16 or more characters and at most 72 UTF-8 bytes.' });
  }
  try {
    if (await findOwnerCredential()) return invalidSetup(res);
    const passwordHash = await bcrypt.hash(password, 12);
    if (!setupAuthorized(setupToken, config.key)) return invalidSetup(res);
    if (!await provisionOwnerCredential(config.email, passwordHash)) return invalidSetup(res);
    return issueSession(res, config, 201);
  } catch {
    // Uncertain write must never reopen provisioning/fall back to configured or legacy credentials.
    return unavailable(res);
  }
}

export async function adminLogin(req, res) {
  const config = configuration();
  if (!config) return unavailable(res);
  const { email, password } = req.body ?? {};
  if (typeof email !== 'string' || email.length > 254 || typeof password !== 'string'
      || !password || Buffer.byteLength(password, 'utf8') > 72) return invalidLogin(res);
  try {
    const credential = await findOwnerCredential();
    if (!credential || credential.email !== config.email || !HASH_FORMAT.test(credential.passwordHash ?? '')) return invalidLogin(res);
    const valid = await bcrypt.compare(password, credential.passwordHash);
    if (!valid || email.trim().toLowerCase() !== config.email) return invalidLogin(res);
    return issueSession(res, config);
  } catch {
    return unavailable(res);
  }
}

export function requireAdmin(req, res, next) {
  res.set('Cache-Control', 'no-store');
  const config = configuration();
  if (!config) return unavailable(res);
  const auth = req.get('Authorization') ?? '';
  const match = /^Bearer ([A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+)$/i.exec(auth);
  if (auth.length > 4096 || !match) return unauthorized(res);
  try {
    const claims = jwt.verify(match[1], config.key, {
      algorithms: [SIGNING_ALGORITHM], issuer: ISSUER, audience: AUDIENCE,
      subject: config.email, maxAge: SESSION_SECONDS,
    });
    if (!Number.isInteger(claims?.exp)) return unauthorized(res);
  } catch {
    return unauthorized(res);
  }
  return next();
}
