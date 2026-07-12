/**
 * Centralised API configuration for the HeavixTech frontend.
 *
 * Set VITE_API_URL in your .env file:
 *   Development → VITE_API_URL=http://localhost:5000
 *   Production  → VITE_API_URL=https://api.heavixtech.com
 *
 * Never hard-code localhost URLs anywhere else in the app.
 */

/** Base URL of the Express backend (no trailing slash) */
export const BACKEND_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

/** Convenience shorthand for /api prefixed calls */
export const API_BASE = `${BACKEND_URL}/api`;

/**
 * Returns the full URL for a backend-hosted image path.
 * Usage: getImageUrl('/uploads/portfolio/photo.jpg')
 */
export const getImageUrl = (path) => {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  return `${BACKEND_URL}${path}`;
};
