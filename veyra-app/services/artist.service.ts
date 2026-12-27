import type { ArtistBooking, ArtistClient, MakeupArtist } from "@/types";
import { SAMPLE_ARTIST_CLIENTS, SAMPLE_ARTISTS } from "@/data/mock-data";
import { API_CONFIG, apiClient } from "./api";

export const artistService = {
  async listArtists(): Promise<MakeupArtist[]> {
    if (!API_CONFIG.isConfigured) return SAMPLE_ARTISTS;
    return apiClient.get<MakeupArtist[]>("/api/v1/artists");
  },

  async getArtistById(id: string): Promise<MakeupArtist | null> {
    if (!API_CONFIG.isConfigured) {
      return SAMPLE_ARTISTS.find((a) => a.id === id) ?? null;
    }
    return apiClient.get<MakeupArtist>(`/api/v1/artists/${encodeURIComponent(id)}`);
  },

  async requestBooking(booking: Omit<ArtistBooking, "id" | "status">): Promise<ArtistBooking> {
    if (!API_CONFIG.isConfigured) {
      return { id: "bk-preview", status: "pending", ...booking };
    }
    return apiClient.post<ArtistBooking>("/api/v1/artists/bookings", booking);
  },

  async listBridgeClients(): Promise<ArtistClient[]> {
    if (!API_CONFIG.isConfigured) return SAMPLE_ARTIST_CLIENTS;
    return apiClient.get<ArtistClient[]>("/api/v1/artist-bridge/clients");
  },
};
