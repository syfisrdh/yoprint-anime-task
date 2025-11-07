// Jikan API Service Layer
import { requestThrottler } from './requestThrottler';

const BASE_URL = 'https://api.jikan.moe/v4';

export interface Anime {
  mal_id: number;
  title: string;
  title_english?: string;
  title_japanese?: string;
  images?: {
    jpg?: {
      image_url?: string;
      large_image_url?: string;
      small_image_url?: string;
    };
    webp?: {
      image_url?: string;
      large_image_url?: string;
      small_image_url?: string;
    };
  };
  synopsis?: string;
  score?: number;
  rank?: number;
  popularity?: number;
  genres?: Array<{ mal_id: number; type: string; name: string; url: string }>;
  studios?: Array<{ mal_id: number; type: string; name: string; url: string }>;
  year?: number;
  status?: string;
  episodes?: number;
  rating?: string;
}

export interface Pagination {
  last_visible_page: number;
  has_next_page: boolean;
  current_page: number;
  items: {
    count: number;
    total: number;
    per_page: number;
  };
}

export interface AnimeListResponse {
  data: Anime[];
  pagination: Pagination;
}

export interface AnimeDetailResponse {
  data: Anime;
}

// Request cancellation support
let searchController: AbortController | null = null;

export const jikanApi = {
  // Fetch latest anime for banner
  async getLatestAnime(limit: number = 10): Promise<Anime[]> {
    return requestThrottler.throttle(async () => {
      const response = await fetch(`${BASE_URL}/seasons/now?limit=${limit}`);
      if (response.status === 429) {
        throw new Error('429 Rate limit exceeded');
      }
      if (!response.ok) {
        throw new Error('Failed to fetch latest anime');
      }
      const data: AnimeListResponse = await response.json();
      return data.data.slice(0, limit);
    });
  },

  // Fetch popular anime
  async getPopularAnime(page: number = 1): Promise<AnimeListResponse> {
    return requestThrottler.throttle(async () => {
      const response = await fetch(`${BASE_URL}/top/anime?page=${page}&limit=20`);
      if (response.status === 429) {
        throw new Error('429 Rate limit exceeded');
      }
      if (!response.ok) {
        throw new Error('Failed to fetch popular anime');
      }
      return await response.json();
    });
  },

  // Fetch trending anime
  async getTrendingAnime(page: number = 1): Promise<AnimeListResponse> {
    return requestThrottler.throttle(async () => {
      const response = await fetch(`${BASE_URL}/top/anime?filter=airing&page=${page}&limit=20`);
      if (response.status === 429) {
        throw new Error('429 Rate limit exceeded');
      }
      if (!response.ok) {
        throw new Error('Failed to fetch trending anime');
      }
      return await response.json();
    });
  },

  // Fetch most watched anime
  async getMostWatchedAnime(page: number = 1): Promise<AnimeListResponse> {
    return requestThrottler.throttle(async () => {
      const response = await fetch(`${BASE_URL}/top/anime?filter=bypopularity&page=${page}&limit=20`);
      if (response.status === 429) {
        throw new Error('429 Rate limit exceeded');
      }
      if (!response.ok) {
        throw new Error('Failed to fetch most watched anime');
      }
      return await response.json();
    });
  },

  // Search anime with debouncing support
  async searchAnime(query: string, page: number = 1): Promise<AnimeListResponse> {
    // Cancel previous request
    if (searchController) {
      searchController.abort();
    }

    // Create new controller for this request
    searchController = new AbortController();

    return requestThrottler.throttle(async () => {
      try {
        const response = await fetch(
          `${BASE_URL}/anime?q=${encodeURIComponent(query)}&page=${page}&limit=20`,
          { signal: searchController?.signal }
        );
        
        if (response.status === 429) {
          throw new Error('429 Rate limit exceeded');
        }
        if (!response.ok) {
          throw new Error('Failed to search anime');
        }
        
        return await response.json();
      } catch (error: any) {
        if (error.name === 'AbortError') {
          throw new Error('Search cancelled');
        }
        throw error;
      }
    });
  },

  // Fetch anime details by ID
  async getAnimeDetails(id: number): Promise<Anime> {
    return requestThrottler.throttle(async () => {
      const response = await fetch(`${BASE_URL}/anime/${id}/full`);
      if (response.status === 429) {
        throw new Error('429 Rate limit exceeded');
      }
      if (response.status === 404) {
        throw new Error('Anime not found');
      }
      if (!response.ok) {
        throw new Error('Failed to fetch anime details');
      }
      const data: AnimeDetailResponse = await response.json();
      return data.data;
    });
  },
};