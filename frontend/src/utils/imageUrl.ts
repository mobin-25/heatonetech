import { Product } from '../types';

const preloadedUrls = new Set<string>();

/**
 * Normalizes legacy `/src/assets/images/...` paths (which only work in Vite dev)
 * to `/images/...` served from `public/images/` in both dev and production.
 */
export function resolveProductImageUrl(url?: string): string {
  const trimmed = (url || '').trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/src/assets/images/')) {
    return `/images/${trimmed.slice('/src/assets/images/'.length)}`;
  }
  return trimmed;
}

/**
 * Returns a deterministic, CDN-optimized image URL for Cloudinary assets
 * and resolves legacy local paths so catalog views share cached URLs.
 */
export function getCatalogImageUrl(url?: string, width: number = 480): string {
  const resolved = resolveProductImageUrl(url);
  if (!resolved) return '';

  const uploadMarker = '/image/upload/';
  const uploadIndex = resolved.indexOf(uploadMarker);

  if (uploadIndex === -1 || !resolved.includes('res.cloudinary.com')) {
    return resolved;
  }

  const prefix = resolved.slice(0, uploadIndex + uploadMarker.length);
  const rest = resolved.slice(uploadIndex + uploadMarker.length);
  if (rest.startsWith('f_auto') || rest.startsWith('q_auto')) {
    return resolved;
  }

  return `${prefix}f_auto,q_auto,w_${width},c_limit/${rest}`;
}

/**
 * Eagerly warms the browser image cache for all catalog product images
 * so opening the Product Catalog renders every product image immediately.
 */
export function preloadProductImages(products: Product[], width: number = 480): void {
  if (typeof window === 'undefined' || !Array.isArray(products)) return;

  for (const product of products) {
    const rawUrl = product?.imageUrl;
    if (!rawUrl) continue;

    const optimizedUrl = getCatalogImageUrl(rawUrl, width);
    if (!optimizedUrl || preloadedUrls.has(optimizedUrl)) continue;

    preloadedUrls.add(optimizedUrl);
    const img = new Image();
    img.referrerPolicy = 'no-referrer';
    img.decoding = 'async';
    img.src = optimizedUrl;
  }
}
