import { variants } from '$lib/data/variants';

const defaultVariant = 'default';

export function isAlternateVariant(value: string | null | undefined): value is 'ops' | 'builder' {
  return value === 'ops' || value === 'builder';
}
const basePath = 'https://briananderson.xyz';

export function addVariant(path: string, variant: string | null | undefined): string {
  if (!isAlternateVariant(variant)) return path;

  // Handle canonical paths
  if (path === '/' || path === '/index.html') {
    return `/${variant}/`;
  }
  if (path === '/resume' || path === '/resume/') {
    return `/${variant}/resume/`;
  }

  // Handle hash-only paths on the homepage (e.g., /#contact -> /ops/#contact)
  if (path.startsWith('/#')) {
    return `/${variant}/${path.slice(1)}`;
  }

  const url = new URL(path, basePath);
  url.searchParams.set('v', variant);
  return url.pathname + url.search + url.hash;
}

export function removeVariant(path: string): string {
  try {
    // If path is relative, we need a base to use URL API
    const url = new URL(path, 'http://temp.com');
    url.searchParams.delete('v');
    // Return path + search (without v) + hash
    return url.pathname + url.search + url.hash;
  } catch {
    return path;
  }
}

export function getVariant(url: URL): string | null {
  // During prerendering, searchParams access is not allowed
  // We can safely skip the query param check and rely on path-based detection
  try {
    const queryVariant = url.searchParams.get('v');
    if (isAlternateVariant(queryVariant)) return queryVariant;
  } catch {
    // Ignore error during prerendering
  }

  const pathParts = url.pathname.split('/').filter(Boolean);
  if (pathParts.length > 0 && variants.find(v => v.key === pathParts[0])) {
    return pathParts[0];
  }

  return null;
}

export function getCanonicalVariantPath(path: string, variant: string | null | undefined): string {
  const cleanPath = removeVariantFromPath(path);
  return addVariant(cleanPath, variant);
}

function removeVariantFromPath(path: string): string {
  let clean = path;

  // First remove query param variant
  clean = removeVariant(clean);

  // Normalize static-file artifacts. On the statically served site the current
  // path can surface as e.g. `/blog/index.html/`, which would otherwise fall
  // through to a malformed `/blog/index.html/?v=ops` link (404). Strip a
  // trailing index.html so canonical variant links resolve correctly.
  clean = clean.replace(/index\.html\/?$/, '');

  // Then remove path prefix variants
  // We check specifically for our known variants to avoid false positives
  for (const v of variants) {
    if (v.key === defaultVariant) continue;

    // Check for /variant/ (e.g. /ops/resume/)
    // or /variant (e.g. /ops)
    const prefixSlash = `/${v.key}/`;
    const exactMatch = `/${v.key}`;

    if (clean.startsWith(prefixSlash)) {
      // /ops/resume/ -> /resume/
      clean = '/' + clean.slice(prefixSlash.length);
    } else if (clean === exactMatch) {
      // /ops -> /
      clean = '/';
    }
  }

  return clean;
}

export function getRedirectTarget(path: string, variant: string | null | undefined): string | null {
  if (!isAlternateVariant(variant)) {
    return null;
  }

  // Only redirect for specifically planned canonical routes
  // Logic: If on generic route (e.g. /) with variant (ops) -> redirect to /ops/
  if (path === '/' || path === '/index.html') {
    return `/${variant}/`;
  }
  if (path === '/resume' || path === '/resume/') {
    return `/${variant}/resume/`;
  }

  return null;
}

export function getCanonicalUrl(path: string): string {
  return `${basePath}${path}`;
}
