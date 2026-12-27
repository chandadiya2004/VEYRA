// ---------------------------------------------------------------------------
// Central API configuration for the upcoming Python FastAPI backend.
// Never hardcode secrets or API keys here.
// ---------------------------------------------------------------------------

const RAW_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

export const API_CONFIG = {
  /** Base URL of the FastAPI server, e.g. http://localhost:8000 */
  baseUrl: RAW_BASE_URL.replace(/\/+$/, ""),
  /** Request timeout in milliseconds */
  timeoutMs: 15_000,
  /** True only when an explicit backend URL has been configured */
  isConfigured: RAW_BASE_URL.trim().length > 0,
} as const;

export const API_ENDPOINTS = {
  auth: {
    login: "/api/v1/auth/login",
    signup: "/api/v1/auth/signup",
    me: "/api/v1/auth/me",
  },
  profile: {
    get: "/api/v1/profile",
    update: "/api/v1/profile",
  },
  products: {
    list: "/api/v1/products",
    create: "/api/v1/products",
    detail: (id: string) => `/api/v1/products/${encodeURIComponent(id)}`,
  },
  assistant: {
    chat: "/api/v1/assistant/chat",
    history: "/api/v1/assistant/history",
  },
  styling: {
    analyze: "/api/v1/styling/analyze",
    suggestions: "/api/v1/styling/suggestions",
  },
  recommendations: {
    list: "/api/v1/recommendations",
    detail: (id: string) => `/api/v1/recommendations/${encodeURIComponent(id)}`,
  },
} as const;

export function buildApiUrl(path: string): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${API_CONFIG.baseUrl}${normalizedPath}`;
}
