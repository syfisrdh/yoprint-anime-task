import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { jikanApi } from '../services/jikanApi';
import type { Anime } from '../services/jikanApi';

export interface AnimeState {
  // Latest anime for banner
  latestAnime: Anime[];
  latestAnimeLoading: boolean;
  latestAnimeError: string | null;

  // Popular anime
  popularAnime: Anime[];
  popularAnimePage: number;
  popularAnimeHasMore: boolean;
  popularAnimeLoading: boolean;
  popularAnimeError: string | null;

  // Trending anime
  trendingAnime: Anime[];
  trendingAnimePage: number;
  trendingAnimeHasMore: boolean;
  trendingAnimeLoading: boolean;
  trendingAnimeError: string | null;

  // Most watched anime
  mostWatchedAnime: Anime[];
  mostWatchedAnimePage: number;
  mostWatchedAnimeHasMore: boolean;
  mostWatchedAnimeLoading: boolean;
  mostWatchedAnimeError: string | null;

  // Search results
  searchResults: Anime[];
  searchQuery: string;
  searchPage: number;
  searchHasMore: boolean;
  searchLoading: boolean;
  searchError: string | null;

  // Anime details
  animeDetails: Record<number, Anime>;
  animeDetailsLoading: Record<number, boolean>;
  animeDetailsError: Record<number, string | null>;

  // Favorites
  favorites: number[];
}

const initialState: AnimeState = {
  latestAnime: [],
  latestAnimeLoading: false,
  latestAnimeError: null,

  popularAnime: [],
  popularAnimePage: 1,
  popularAnimeHasMore: false,
  popularAnimeLoading: false,
  popularAnimeError: null,

  trendingAnime: [],
  trendingAnimePage: 1,
  trendingAnimeHasMore: false,
  trendingAnimeLoading: false,
  trendingAnimeError: null,

  mostWatchedAnime: [],
  mostWatchedAnimePage: 1,
  mostWatchedAnimeHasMore: false,
  mostWatchedAnimeLoading: false,
  mostWatchedAnimeError: null,

  searchResults: [],
  searchQuery: '',
  searchPage: 1,
  searchHasMore: false,
  searchLoading: false,
  searchError: null,

  animeDetails: {},
  animeDetailsLoading: {},
  animeDetailsError: {},

  favorites: JSON.parse(localStorage.getItem('animeFavorites') || '[]'),
};

// Async thunks
export const fetchLatestAnime = createAsyncThunk(
  'anime/fetchLatest',
  async (limit: number = 10) => {
    return await jikanApi.getLatestAnime(limit);
  }
);

export const fetchPopularAnime = createAsyncThunk(
  'anime/fetchPopular',
  async (page: number = 1) => {
    return await jikanApi.getPopularAnime(page);
  }
);

export const fetchTrendingAnime = createAsyncThunk(
  'anime/fetchTrending',
  async (page: number = 1) => {
    return await jikanApi.getTrendingAnime(page);
  }
);

export const fetchMostWatchedAnime = createAsyncThunk(
  'anime/fetchMostWatched',
  async (page: number = 1) => {
    return await jikanApi.getMostWatchedAnime(page);
  }
);

export const searchAnime = createAsyncThunk(
  'anime/search',
  async ({ query, page }: { query: string; page: number }, { rejectWithValue }) => {
    try {
      return await jikanApi.searchAnime(query, page);
    } catch (error: any) {
      if (error.message === 'Search cancelled') {
        return rejectWithValue('Search cancelled');
      }
      return rejectWithValue(error.message || 'Failed to search anime');
    }
  }
);

export const fetchAnimeDetails = createAsyncThunk(
  'anime/fetchDetails',
  async (id: number, { rejectWithValue }) => {
    try {
      return await jikanApi.getAnimeDetails(id);
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch anime details');
    }
  }
);

const animeSlice = createSlice({
  name: 'anime',
  initialState,
  reducers: {
    clearSearch: (state) => {
      state.searchResults = [];
      state.searchQuery = '';
      state.searchPage = 1;
      state.searchHasMore = false;
      state.searchError = null;
    },
    toggleFavorite: (state, action: PayloadAction<number>) => {
      const id = action.payload;
      const index = state.favorites.indexOf(id);
      if (index > -1) {
        state.favorites.splice(index, 1);
      } else {
        state.favorites.push(id);
      }
      localStorage.setItem('animeFavorites', JSON.stringify(state.favorites));
    },
    saveAnimeToDetails: (state, action: PayloadAction<Anime>) => {
      const anime = action.payload;
      state.animeDetails[anime.mal_id] = anime;
    },
  },
  extraReducers: (builder) => {
    // Latest anime
    builder
      .addCase(fetchLatestAnime.pending, (state) => {
        state.latestAnimeLoading = true;
        state.latestAnimeError = null;
      })
      .addCase(fetchLatestAnime.fulfilled, (state, action) => {
        state.latestAnimeLoading = false;
        state.latestAnime = action.payload;
      })
      .addCase(fetchLatestAnime.rejected, (state, action) => {
        state.latestAnimeLoading = false;
        state.latestAnimeError = action.error.message || 'Failed to fetch latest anime';
      });

    // Popular anime
    builder
      .addCase(fetchPopularAnime.pending, (state) => {
        state.popularAnimeLoading = true;
        state.popularAnimeError = null;
      })
      .addCase(fetchPopularAnime.fulfilled, (state, action) => {
        state.popularAnimeLoading = false;
        if (action.meta.arg === 1) {
          state.popularAnime = action.payload.data;
        } else {
          state.popularAnime.push(...action.payload.data);
        }
        state.popularAnimePage = action.payload.pagination.current_page;
        state.popularAnimeHasMore = action.payload.pagination.has_next_page;
      })
      .addCase(fetchPopularAnime.rejected, (state, action) => {
        state.popularAnimeLoading = false;
        state.popularAnimeError = action.error.message || 'Failed to fetch popular anime';
      });

    // Trending anime
    builder
      .addCase(fetchTrendingAnime.pending, (state) => {
        state.trendingAnimeLoading = true;
        state.trendingAnimeError = null;
      })
      .addCase(fetchTrendingAnime.fulfilled, (state, action) => {
        state.trendingAnimeLoading = false;
        if (action.meta.arg === 1) {
          state.trendingAnime = action.payload.data;
        } else {
          state.trendingAnime.push(...action.payload.data);
        }
        state.trendingAnimePage = action.payload.pagination.current_page;
        state.trendingAnimeHasMore = action.payload.pagination.has_next_page;
      })
      .addCase(fetchTrendingAnime.rejected, (state, action) => {
        state.trendingAnimeLoading = false;
        state.trendingAnimeError = action.error.message || 'Failed to fetch trending anime';
      });

    // Most watched anime
    builder
      .addCase(fetchMostWatchedAnime.pending, (state) => {
        state.mostWatchedAnimeLoading = true;
        state.mostWatchedAnimeError = null;
      })
      .addCase(fetchMostWatchedAnime.fulfilled, (state, action) => {
        state.mostWatchedAnimeLoading = false;
        if (action.meta.arg === 1) {
          state.mostWatchedAnime = action.payload.data;
        } else {
          state.mostWatchedAnime.push(...action.payload.data);
        }
        state.mostWatchedAnimePage = action.payload.pagination.current_page;
        state.mostWatchedAnimeHasMore = action.payload.pagination.has_next_page;
      })
      .addCase(fetchMostWatchedAnime.rejected, (state, action) => {
        state.mostWatchedAnimeLoading = false;
        state.mostWatchedAnimeError = action.error.message || 'Failed to fetch most watched anime';
      });

    // Search anime
    builder
      .addCase(searchAnime.pending, (state) => {
        state.searchLoading = true;
        state.searchError = null;
      })
      .addCase(searchAnime.fulfilled, (state, action) => {
        state.searchLoading = false;
        if (action.meta.arg.page === 1) {
          state.searchResults = action.payload.data;
        } else {
          state.searchResults.push(...action.payload.data);
        }
        state.searchQuery = action.meta.arg.query;
        state.searchPage = action.payload.pagination.current_page;
        state.searchHasMore = action.payload.pagination.has_next_page;
      })
      .addCase(searchAnime.rejected, (state, action) => {
        state.searchLoading = false;
        if (action.payload !== 'Search cancelled') {
          state.searchError = action.payload as string || 'Failed to search anime';
        }
      });

    // Anime details
    builder
      .addCase(fetchAnimeDetails.pending, (state, action) => {
        const id = action.meta.arg;
        state.animeDetailsLoading[id] = true;
        state.animeDetailsError[id] = null;
      })
      .addCase(fetchAnimeDetails.fulfilled, (state, action) => {
        const id = action.payload.mal_id;
        state.animeDetailsLoading[id] = false;
        state.animeDetails[id] = action.payload;
      })
      .addCase(fetchAnimeDetails.rejected, (state, action) => {
        const id = action.meta.arg;
        state.animeDetailsLoading[id] = false;
        state.animeDetailsError[id] = action.payload as string || 'Failed to fetch anime details';
      });
  },
});

export const { clearSearch, toggleFavorite, saveAnimeToDetails } = animeSlice.actions;

// Toggle favorite and ensure anime data is saved
export const toggleFavoriteAnime = createAsyncThunk(
  'anime/toggleFavoriteAnime',
  async ({ animeId, anime }: { animeId: number; anime?: Anime }, { dispatch, getState }) => {
    dispatch(toggleFavorite(animeId));
    const state = getState() as { anime: AnimeState };
    
    // If anime object is provided and not in animeDetails, save it
    if (anime && !state.anime.animeDetails[animeId]) {
      dispatch(saveAnimeToDetails(anime));
    } 
    else if (!state.anime.animeDetails[animeId]) {
      // If anime not provided and not in animeDetails, fetch it
      try {
        await dispatch(fetchAnimeDetails(animeId));
      } catch (error) {
        console.warn(`Failed to fetch anime ${animeId} details:`, error);
      }
    }
    
    return animeId;
  }
);

export default animeSlice.reducer;