export function normalizeConfiguredApiBase(rawBase?: string | null): string {
  const trimmed = String(rawBase ?? '').trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return '';
    }
    return parsed.origin;
  } catch {
    return '';
  }
}

export function resolveAppApiUrl(
  path: string,
  configuredBase: string | null | undefined = getConfiguredApiBase()
): string {
  const cleanPath = String(path ?? '').trim();
  if (!cleanPath) return '';
  if (/^https?:\/\//i.test(cleanPath)) return cleanPath;
  const normalizedPath = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
  const base = normalizeConfiguredApiBase(configuredBase);
  if (!base) return normalizedPath;
  return `${base}${normalizedPath}`;
}

export function getConfiguredApiBase(): string {
  try {
    const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
    return normalizeConfiguredApiBase(env?.VITE_API_BASE_URL);
  } catch {
    return '';
  }
}
