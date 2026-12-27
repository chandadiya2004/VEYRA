// ---------------------------------------------------------------------------
// VEYRA – AI-Powered Personal Beauty Ecosystem
// Complete TypeScript contracts prepared for Python FastAPI integration.
// ---------------------------------------------------------------------------

export type SkinType =
  | "normal"
  | "dry"
  | "oily"
  | "combination"
  | "sensitive";

export type HairType =
  | "straight"
  | "wavy"
  | "curly"
  | "coily"
  | "fine"
  | "thick";

export type BudgetPreference =
  | "budget"
  | "mid_range"
  | "luxury"
  | "flexible";

export type WeatherPreference =
  | "humid"
  | "dry"
  | "cold"
  | "hot"
  | "rainy"
  | "temperate";

export type OccasionPreference =
  | "everyday"
  | "work"
  | "office"
  | "college"
  | "casual"
  | "party"
  | "evening"
  | "wedding"
  | "festive"
  | "festival"
  | "travel";

export type ProductCategory =
  | "cleanser"
  | "toner"
  | "serum"
  | "moisturizer"
  | "sunscreen"
  | "primer"
  | "foundation"
  | "concealer"
  | "blush"
  | "eyes"
  | "lips"
  | "setting"
  | "makeup"
  | "haircare"
  | "fragrance"
  | "bodycare"
  | "other";

export type RecommendationCategory =
  | "skincare"
  | "makeup"
  | "hairstyle"
  | "jewellery"
  | "routine"
  | "product_match";

export type SupportedLanguage = "en" | "hi" | "bn";

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  location?: string;
  bio?: string;
  skinType: SkinType;
  skinTone?: string;
  undertone?: "warm" | "cool" | "neutral" | "olive";
  skinConcerns: string[];
  hairType: HairType;
  hairConcerns: string[];
  allergies: string[];
  sensitivities: string[];
  budgetPreference: BudgetPreference;
  monthlyBudget?: number;
  stylingPreferences: string[];
  preferredWeather: WeatherPreference[];
  preferredOccasions: OccasionPreference[];
  avatarUrl?: string;
  updatedAt: string;
}

export interface BeautyProduct {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  notes?: string;
  keyIngredients?: string[];
  shade?: string;
  price?: number;
  purchaseDate?: string;
  expiryMonth?: string;
  expiryDate?: string;
  baseFormula?: "water" | "silicone" | "oil" | "powder" | "other";
  imageUrl?: string;
  usageCount?: number;
  isFavorite?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProductInput {
  name: string;
  brand: string;
  category: ProductCategory;
  notes?: string;
  keyIngredients?: string[];
  shade?: string;
  price?: number;
  purchaseDate?: string;
  expiryMonth?: string;
  expiryDate?: string;
  imageUrl?: string;
  isFavorite?: boolean;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
  status?: "sent" | "pending" | "error";
  isSample?: boolean;
  referencedProductIds?: string[];
  steps?: string[];
}

export interface RoutineStep {
  order: number;
  title: string;
  productName: string;
  instruction: string;
  duration?: string;
}

export interface BeautyRoutine {
  id: string;
  title: string;
  timeOfDay: "morning" | "evening" | "occasion";
  summary: string;
  estimatedMinutes: number;
  tags: string[];
  steps: RoutineStep[];
  isSample: boolean;
}

export interface RecommendationRecord {
  id: string;
  title: string;
  question: string;
  summary: string;
  fullResponse: string;
  category: RecommendationCategory;
  createdAt: string;
  isSaved: boolean;
  tags: string[];
  isSample: boolean;
  feedback?: string;
  rating?: number;
  usedProducts?: string[];
}

export interface PhotoUploadItem {
  id: string;
  slot: "face" | "hand" | "skin" | "technique";
  fileName: string;
  fileSizeBytes: number;
  previewUrl: string;
  uploadedAt: string;
}

export interface StylingSuggestion {
  id: string;
  group: "hairstyle" | "jewellery" | "makeup";
  title: string;
  description: string;
  whyItWorks: string;
  occasion: string;
  isSample: boolean;
}

export interface BeautyEvent {
  id: string;
  title: string;
  occasion: OccasionPreference;
  date: string;
  time: string;
  outfitColor: string;
  weather: WeatherPreference;
  notes: string;
  suggestedLook: string;
  linkedProducts: string[];
}

export interface MakeupArtist {
  id: string;
  name: string;
  specialty: string;
  location: string;
  rating: number;
  reviewCount: number;
  startingPrice: number;
  availability: string;
  experienceYears: number;
  bio: string;
  portfolioImages: string[];
  services: Array<{ name: string; price: number; duration: string }>;
  verified: boolean;
}

export interface ArtistBooking {
  id: string;
  artistId: string;
  artistName: string;
  serviceName: string;
  date: string;
  time: string;
  location: string;
  status: "pending" | "confirmed";
}

export interface ShadeMatch {
  id: string;
  brand: string;
  productName: string;
  shadeCode: string;
  shadeName: string;
  hex: string;
  undertone: "warm" | "cool" | "neutral" | "olive";
  depth: "fair" | "light" | "medium" | "tan" | "deep";
  finish: string;
  matchScore: number;
  price: number;
}

export interface SpendingEntry {
  id: string;
  month: string;
  productName: string;
  category: string;
  amount: number;
  date: string;
}

export interface CompatibilityRuleResult {
  status: "compatible" | "caution" | "conflict";
  headline: string;
  summary: string;
  warnings: string[];
  tips: string[];
  alternatives: string[];
}

export interface ArtistClient {
  id: string;
  name: string;
  occasion: string;
  eventDate: string;
  skinType: SkinType;
  undertone: "warm" | "cool" | "neutral" | "olive";
  allergies: string[];
  preferences: string[];
  savedLook: string;
  aiNotes: string[];
  messages: Array<{ id: string; sender: "artist" | "client"; text: string; time: string }>;
}

export interface TravelKitItem {
  id: string;
  name: string;
  category: string;
  source: "owned" | "essential";
  packed: boolean;
  reason: string;
}

export interface SkinAnalysisMetric {
  label: string;
  score: number;
  confidence: number;
  note: string;
}

export interface TechniqueScore {
  area: string;
  score: number;
  feedback: string;
  tip: string;
}

// ---------------------------------------------------------------------------
// API Request & Response Contracts (Python FastAPI Integration)
// ---------------------------------------------------------------------------

export interface ApiResponse<T> {
  data: T;
  message?: string;
  meta?: {
    requestId?: string;
    timestamp?: string;
  };
}

export interface ApiErrorPayload {
  detail: string;
  code?: string;
  fieldErrors?: Record<string, string>;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface AuthLoginRequest {
  email: string;
  password: string;
}

export interface AuthSignupRequest {
  fullName: string;
  email: string;
  password: string;
}

export interface AuthSessionResponse {
  user: Pick<UserProfile, "id" | "fullName" | "email">;
  accessToken: string;
  tokenType: "bearer";
}

export interface AssistantChatRequest {
  message: string;
  conversationId?: string;
  includeProducts?: boolean;
  includeProfile?: boolean;
  language?: SupportedLanguage;
}

export interface AssistantChatResponse {
  conversationId: string;
  reply: ChatMessage;
  suggestedFollowUps?: string[];
}

export interface PhotoStylingRequest {
  slot: "face" | "hand" | "skin" | "technique";
  occasion?: OccasionPreference;
  preferences?: string[];
}

export interface PhotoStylingResponse {
  suggestions: StylingSuggestion[];
  analyzedAt: string;
}
