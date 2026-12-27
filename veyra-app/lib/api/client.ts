// ---------------------------------------------------------------------------
// Reusable REST API request utilities for Python FastAPI integration.
// ---------------------------------------------------------------------------

import type { ApiErrorPayload } from "@/types";
import { API_CONFIG, buildApiUrl } from "./config";

export class ApiError extends Error {
  status: number;
  code?: string;
  fieldErrors?: Record<string, string>;

  constructor(
    message: string,
    status: number,
    options?: { code?: string; fieldErrors?: Record<string, string> },
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = options?.code;
    this.fieldErrors = options?.fieldErrors;
  }
}

export interface RequestOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  token?: string;
  timeoutMs?: number;
}

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  if (!API_CONFIG.isConfigured) {
    throw new ApiError(
      "Backend API URL is not configured. Set NEXT_PUBLIC_API_URL to connect to the FastAPI server.",
      0,
      { code: "API_NOT_CONFIGURED" },
    );
  }

  const {
    body,
    token,
    timeoutMs = API_CONFIG.timeoutMs,
    headers: customHeaders,
    ...rest
  } = options;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  const isFormData =
    typeof FormData !== "undefined" && body instanceof FormData;

  const headers = new Headers(customHeaders);
  if (!isFormData && body !== undefined && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (!headers.has("Accept")) {
    headers.set("Accept", "application/json");
  }
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  try {
    const response = await fetch(buildApiUrl(path), {
      ...rest,
      headers,
      body:
        body === undefined
          ? undefined
          : isFormData
            ? body
            : JSON.stringify(body),
      signal: controller.signal,
    });

    if (!response.ok) {
      let payload: Partial<ApiErrorPayload> = {};
      try {
        payload = (await response.json()) as Partial<ApiErrorPayload>;
      } catch {
        // Response body was not JSON; fall back to status text.
      }
      throw new ApiError(
        payload.detail ?? `Request failed with status ${response.status}`,
        response.status,
        { code: payload.code, fieldErrors: payload.fieldErrors },
      );
    }

    if (response.status === 204) {
      return undefined as T;
    }

    return (await response.json()) as T;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new ApiError("The request timed out. Please try again.", 408, {
        code: "REQUEST_TIMEOUT",
      });
    }
    throw new ApiError(
      "Unable to reach the VEYRA server. Please check your connection.",
      0,
      { code: "NETWORK_ERROR" },
    );
  } finally {
    clearTimeout(timeoutId);
  }
}

export const apiClient = {
  get: <T>(path: string, options?: Omit<RequestOptions, "method" | "body">) =>
    apiRequest<T>(path, { ...options, method: "GET" }),
  post: <T>(
    path: string,
    body?: unknown,
    options?: Omit<RequestOptions, "method" | "body">,
  ) => apiRequest<T>(path, { ...options, method: "POST", body }),
  put: <T>(
    path: string,
    body?: unknown,
    options?: Omit<RequestOptions, "method" | "body">,
  ) => apiRequest<T>(path, { ...options, method: "PUT", body }),
  patch: <T>(
    path: string,
    body?: unknown,
    options?: Omit<RequestOptions, "method" | "body">,
  ) => apiRequest<T>(path, { ...options, method: "PATCH", body }),
  delete: <T>(path: string, options?: Omit<RequestOptions, "method" | "body">) =>
    apiRequest<T>(path, { ...options, method: "DELETE" }),
};
