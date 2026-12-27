import type {
  AssistantChatRequest,
  AssistantChatResponse,
  PhotoStylingRequest,
  PhotoStylingResponse,
} from "@/types";
import { SAMPLE_STYLING_SUGGESTIONS } from "@/data/mock-data";
import { API_CONFIG, API_ENDPOINTS, apiClient } from "./api";

export const aiService = {
  async chat(request: AssistantChatRequest): Promise<AssistantChatResponse> {
    if (!API_CONFIG.isConfigured) {
      return {
        conversationId: request.conversationId ?? "preview-session",
        reply: {
          id: "preview-reply",
          role: "assistant",
          content:
            "Preview mode: Live AI replies require connecting the Python FastAPI backend via NEXT_PUBLIC_API_URL.",
          createdAt: "2026-12-27T12:00:00Z",
          status: "sent",
          isSample: true,
        },
        suggestedFollowUps: [
          "Show how to layer my existing serum and moisturizer.",
          "Adapt this routine for humid evening weather.",
        ],
      };
    }
    return apiClient.post<AssistantChatResponse>(API_ENDPOINTS.assistant.chat, request);
  },

  async analyzePhoto(request: PhotoStylingRequest): Promise<PhotoStylingResponse> {
    if (!API_CONFIG.isConfigured) {
      return {
        suggestions: SAMPLE_STYLING_SUGGESTIONS,
        analyzedAt: "2026-12-27T12:00:00Z",
      };
    }
    return apiClient.post<PhotoStylingResponse>(API_ENDPOINTS.styling.analyze, request);
  },
};
