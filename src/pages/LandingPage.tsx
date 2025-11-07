import { useEffect } from 'react';
import BannerCarousel from '../components/BannerCarousel';
import AnimeSection from '../components/AnimeSection';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  fetchPopularAnime,
  fetchTrendingAnime,
  fetchMostWatchedAnime,
} from '../store/animeSlice';

const LandingPage = () => {
  const dispatch = useAppDispatch();
  const {
    popularAnime,
    popularAnimeLoading,
    popularAnimeError,
    popularAnimePage,
    popularAnimeHasMore,
    trendingAnime,
    trendingAnimeLoading,
    trendingAnimeError,
    trendingAnimePage,
    trendingAnimeHasMore,
    mostWatchedAnime,
    mostWatchedAnimeLoading,
    mostWatchedAnimeError,
    mostWatchedAnimePage,
    mostWatchedAnimeHasMore,
  } = useAppSelector((state) => state.anime);

  useEffect(() => {
    /*
      To avoid rate limiting when fetching latest, trending, popular, and most watched anime,
      each request will have a debounce about 500ms before requesting another data.
      Request 1: Latest anime (handled by BannerCarousel)
      Request 2: Trending anime (after 500ms)
      Request 3: Popular anime (after 1000ms)
      Request 4: Most watched (after 1500ms)
    */
    
    if (trendingAnime.length === 0) {
      setTimeout(() => {
        dispatch(fetchTrendingAnime(1));
      }, 500);
    }
    
    if (popularAnime.length === 0) {
      setTimeout(() => {
        dispatch(fetchPopularAnime(1));
      }, 1000);
    }
    
    if (mostWatchedAnime.length === 0) {
      setTimeout(() => {
        dispatch(fetchMostWatchedAnime(1));
      }, 1500);
    }
  }, [dispatch, popularAnime.length, trendingAnime.length, mostWatchedAnime.length]);

  const handleLoadMorePopular = () => {
    dispatch(fetchPopularAnime(popularAnimePage + 1));
  };

  const handleLoadMoreTrending = () => {
    dispatch(fetchTrendingAnime(trendingAnimePage + 1));
  };

  const handleLoadMoreMostWatched = () => {
    dispatch(fetchMostWatchedAnime(mostWatchedAnimePage + 1));
  };

  return (
    <div className="min-h-screen">
      <BannerCarousel />

      <div className="container mx-auto px-4 py-8">
        <AnimeSection
          title="Trending Now 🔥"
          anime={trendingAnime}
          loading={trendingAnimeLoading}
          error={trendingAnimeError}
          onLoadMore={handleLoadMoreTrending}
          hasMore={trendingAnimeHasMore}
        />
        <AnimeSection
          title="Popular Anime ⭐"
          anime={popularAnime}
          loading={popularAnimeLoading}
          error={popularAnimeError}
          onLoadMore={handleLoadMorePopular}
          hasMore={popularAnimeHasMore}
        />
        <AnimeSection
          title="Most Watched 👀"
          anime={mostWatchedAnime}
          loading={mostWatchedAnimeLoading}
          error={mostWatchedAnimeError}
          onLoadMore={handleLoadMoreMostWatched}
          hasMore={mostWatchedAnimeHasMore}
        />
      </div>
    </div>
  );
};

export default LandingPage;