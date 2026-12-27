// ---------------------------------------------------------------------------
// Centralized REST API service layer for Python FastAPI integration.
// Re-exports core client utilities with clean mock fallbacks in services/*.
// ---------------------------------------------------------------------------

export { API_CONFIG, API_ENDPOINTS, buildApiUrl, ApiError, apiClient, apiRequest } from "@/lib/api";
export type { RequestOptions } from "@/lib/api";
