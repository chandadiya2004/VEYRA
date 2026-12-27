import type {
  AuthLoginRequest,
  AuthSessionResponse,
  AuthSignupRequest,
  UserProfile,
} from "@/types";
import { SAMPLE_PROFILE } from "@/data/mock-data";
import { API_CONFIG, API_ENDPOINTS, apiClient } from "./api";

export const authService = {
  async login(payload: AuthLoginRequest): Promise<AuthSessionResponse | null> {
    if (!API_CONFIG.isConfigured) return null;
    return apiClient.post<AuthSessionResponse>(API_ENDPOINTS.auth.login, payload);
  },

  async signup(payload: AuthSignupRequest): Promise<AuthSessionResponse | null> {
    if (!API_CONFIG.isConfigured) return null;
    return apiClient.post<AuthSessionResponse>(API_ENDPOINTS.auth.signup, payload);
  },

  async getProfile(): Promise<UserProfile> {
    if (!API_CONFIG.isConfigured) return SAMPLE_PROFILE;
    return apiClient.get<UserProfile>(API_ENDPOINTS.profile.get);
  },

  async updateProfile(profile: Partial<UserProfile>): Promise<UserProfile> {
    if (!API_CONFIG.isConfigured) return { ...SAMPLE_PROFILE, ...profile };
    return apiClient.put<UserProfile>(API_ENDPOINTS.profile.update, profile);
  },
};
