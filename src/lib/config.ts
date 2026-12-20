export const API_URL = import.meta.env.VITE_API_URL;
export const MEDIA_URL = import.meta.env.VITE_MEDIA_URL;

export function mediaUrl(path?: string) {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const origin = String(MEDIA_URL || "").replace(/\/$/, "");
  return `${origin}${path.startsWith("/") ? path : `/${path}`}`;
}
