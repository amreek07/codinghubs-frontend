const PRIVATE_HOSTS = new Set(["localhost", "127.0.0.1", "0.0.0.0", "[::1]"]);

function isPrivateHost(hostname: string) {
  return PRIVATE_HOSTS.has(hostname);
}

function toSameOriginPath(value: string, fallback: string) {
  try {
    const url = new URL(value);
    if (import.meta.env.PROD && isPrivateHost(url.hostname)) {
      return `${url.pathname}${url.search}` || fallback;
    }
    return value;
  } catch {
    return value || fallback;
  }
}

export const API_URL = toSameOriginPath(String(import.meta.env.VITE_API_URL || ""), "/api/v1");
export const MEDIA_URL = import.meta.env.VITE_MEDIA_URL;

export function mediaUrl(path?: string) {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return toSameOriginPath(path, path);
  }
  const origin = String(MEDIA_URL || "").replace(/\/$/, "");
  if (!origin) return path.startsWith("/") ? path : `/${path}`;
  return toSameOriginPath(
    `${origin}${path.startsWith("/") ? path : `/${path}`}`,
    path.startsWith("/") ? path : `/${path}`,
  );
}
