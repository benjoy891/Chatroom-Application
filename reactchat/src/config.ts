const ORIGIN = import.meta.env.DEV
  ? "http://127.0.0.1:8000"
  : window.location.origin;

export const BASE_URL = `${ORIGIN}/api`;
export const MEDIA_URL = ORIGIN;
export const WS_ROOT = ORIGIN.replace(/^http/, "ws");