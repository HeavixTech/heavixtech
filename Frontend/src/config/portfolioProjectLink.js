// Keep identical to Frontend/src/config/portfolioProjectLink.js.
// This only checks URL shape; verify each destination publicly in a signed-out browser before publishing.
export function publicProjectUrl(input) {
  if (typeof input !== 'string' || input.length > 2048) return undefined;
  const value = input.trim();
  if (!/^https:\/\//i.test(value) || Array.from(value).some(c => c.charCodeAt(0) <= 32 || c.charCodeAt(0) === 127)) return undefined;
  try {
    const url = new URL(value);
    const host = url.hostname.replace(/\.$/, '').toLowerCase();
    const labels = host.split('.');
    if (url.protocol !== 'https:' || url.username || url.password || url.port
        || labels.length < 2 || labels.some(label => !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label))
        || !/^(?:[a-z]{2,63}|xn--[a-z0-9-]{2,59})$/.test(labels.at(-1))
        || /\.(?:localhost|local|localdomain|internal|intranet|lan|home|test|invalid|example|onion)$/.test(host)
        || ['heavixtech.com', 'www.heavixtech.com', 'example.com', 'example.org', 'example.net'].includes(host)
        || /^\d+\.\d+\.\d+\.\d+$/.test(host)
        || [...url.searchParams.keys()].some(key => /^(?:token|access[_-]?token|auth|authorization|api[_-]?key|key|password|secret|signature|sig|x-amz-signature)$/i.test(key))) {
      return undefined;
    }
    return url.href.length <= 2048 ? url.href : undefined;
  } catch {
    return undefined;
  }
}

export const PORTFOLIO_LINK_LABELS = Object.freeze({
  demo: 'Open live demo',
  write_up: 'Read project write-up',
  project_site: 'Visit project site',
});

export function projectLinkKind(kind) {
  return typeof kind === 'string' && Object.hasOwn(PORTFOLIO_LINK_LABELS, kind);
}
