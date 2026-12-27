import type { BeautyProduct, ProductInput } from "@/types";
import { SAMPLE_PRODUCTS } from "@/data/mock-data";
import { API_CONFIG, API_ENDPOINTS, apiClient } from "./api";

export const inventoryService = {
  async list(): Promise<BeautyProduct[]> {
    if (!API_CONFIG.isConfigured) return SAMPLE_PRODUCTS;
    return apiClient.get<BeautyProduct[]>(API_ENDPOINTS.products.list);
  },

  async create(input: ProductInput): Promise<BeautyProduct> {
    if (!API_CONFIG.isConfigured) {
      return {
        id: "prod-preview",
        ...input,
        createdAt: "2026-12-27T00:00:00Z",
        updatedAt: "2026-12-27T00:00:00Z",
      };
    }
    return apiClient.post<BeautyProduct>(API_ENDPOINTS.products.create, input);
  },

  async update(id: string, input: Partial<ProductInput>): Promise<BeautyProduct> {
    if (!API_CONFIG.isConfigured) {
      const existing = SAMPLE_PRODUCTS.find((p) => p.id === id) ?? SAMPLE_PRODUCTS[0];
      return { ...existing, ...input };
    }
    return apiClient.put<BeautyProduct>(API_ENDPOINTS.products.detail(id), input);
  },

  async remove(id: string): Promise<void> {
    if (!API_CONFIG.isConfigured) return;
    await apiClient.delete<void>(API_ENDPOINTS.products.detail(id));
  },
};
