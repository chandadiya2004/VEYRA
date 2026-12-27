import type {
  BeautyEvent,
  BeautyRoutine,
  RecommendationRecord,
  ShadeMatch,
} from "@/types";
import {
  SAMPLE_EVENTS,
  SAMPLE_RECOMMENDATIONS,
  SAMPLE_ROUTINES,
  SAMPLE_SHADE_MATCHES,
} from "@/data/mock-data";
import { API_CONFIG, API_ENDPOINTS, apiClient } from "./api";

export const beautyService = {
  async getRoutines(): Promise<BeautyRoutine[]> {
    if (!API_CONFIG.isConfigured) return SAMPLE_ROUTINES;
    return apiClient.get<BeautyRoutine[]>("/api/v1/routines");
  },

  async getRecommendations(): Promise<RecommendationRecord[]> {
    if (!API_CONFIG.isConfigured) return SAMPLE_RECOMMENDATIONS;
    return apiClient.get<RecommendationRecord[]>(API_ENDPOINTS.recommendations.list);
  },

  async getEvents(): Promise<BeautyEvent[]> {
    if (!API_CONFIG.isConfigured) return SAMPLE_EVENTS;
    return apiClient.get<BeautyEvent[]>("/api/v1/planner/events");
  },

  async getShadeMatches(): Promise<ShadeMatch[]> {
    if (!API_CONFIG.isConfigured) return SAMPLE_SHADE_MATCHES;
    return apiClient.get<ShadeMatch[]>("/api/v1/shades/matches");
  },
};
