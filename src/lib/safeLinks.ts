const ALLOWED_HOSTS = new Set<string>([
  'ojasawasthii.vercel.app',
  'amazon.in',
  'www.amazon.in',
  'a.co',
  'play.google.com',
  'linkedin.com',
  'www.linkedin.com',
  'instagram.com',
  'www.instagram.com',
  't.me',
  'ojas-newsletter.beehiiv.com',
  'life-global.org',
  'www.life-global.org',
  'app-na2.hubspot.com',
]);

/**
 * Validates outbound URLs against the strict https/mailto allow-list.
 * Rejects javascript:, data:, vbscript:, relative protocol, or unlisted hosts.
 */
export function getSafeHref(rawUrl: string | undefined | null): string | null {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  if (trimmed.toLowerCase().startsWith('mailto:')) {
    const addr = trimmed.slice(7).trim();
    if (!addr || /[\s<>"'`]/.test(addr) || !addr.includes('@')) return null;
    return `mailto:${addr}`;
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (parsed.protocol !== 'https:') return null;

  const host = parsed.hostname.toLowerCase();
  if (!ALLOWED_HOSTS.has(host)) return null;

  return parsed.toString();
}

export function isAllowedHost(hostname: string): boolean {
  return ALLOWED_HOSTS.has(hostname.toLowerCase());
}
