import { siteConfig } from '@/config/site';

/**
 * Resolves a site-relative path or absolute URL into a full canonical URL.
 */
export function toAbsoluteUrl(pathname = '/') {
  if (!pathname) {
    return siteConfig.url;
  }

  if (/^https?:\/\//i.test(pathname)) {
    return pathname;
  }

  return new URL(pathname, siteConfig.url).toString();
}

/**
 * Safely serializes JSON-LD for inline `<script type="application/ld+json">`.
 */
export function serializeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
