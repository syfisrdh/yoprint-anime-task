import { useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ArrowLeft } from 'lucide-react';
import AnimeCard from '../components/AnimeCard';
import { Button } from '../components/ui/button';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { fetchAnimeDetails } from '../store/animeSlice';
import type { Anime } from '../services/jikanApi';

const FavoritesPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const {
    favorites,
    animeDetails,
    animeDetailsLoading,
    popularAnime,
    trendingAnime,
    mostWatchedAnime,
    latestAnime,
    searchResults,
  } = useAppSelector((state) => state.anime);

  // Helper function to find anime across all lists
  const findAnimeInLists = (id: number): Anime | undefined => {
    // Check animeDetails first
    if (animeDetails[id]) {
      return animeDetails[id];
    }

    // Search in all lists
    const allLists = [
      ...popularAnime,
      ...trendingAnime,
      ...mostWatchedAnime,
      ...latestAnime,
      ...searchResults,
    ];

    return allLists.find((anime) => anime.mal_id === id);
  };

  const favoriteAnime = useMemo(() => {
    return favorites
      .map((id) => findAnimeInLists(id))
      .filter((anime) => anime !== undefined) as Anime[];
  }, [favorites, animeDetails, popularAnime, trendingAnime, mostWatchedAnime, latestAnime, searchResults]);

  // Fetch missing anime details
  useEffect(() => {
    favorites.forEach((id) => {
      const anime = findAnimeInLists(id);
      const isInDetails = animeDetails[id] !== undefined;
      const isLoading = animeDetailsLoading[id] === true;
      
      // If anime not found in any list and not in details, fetch it
      if (!anime && !isInDetails && !isLoading) {
        dispatch(fetchAnimeDetails(id));
      } else if (anime && !isInDetails) {
        // If found in lists but not in animeDetails, check if we need to fetch complete data
        const hasCompleteData = anime.images?.jpg?.large_image_url || anime.images?.jpg?.image_url;
        if (!hasCompleteData && !isLoading) {
          dispatch(fetchAnimeDetails(id));
        }
      }
    });
  }, [favorites, dispatch, animeDetails, animeDetailsLoading, popularAnime, trendingAnime, mostWatchedAnime, latestAnime, searchResults]);

  return (
    <div className="container mx-auto px-4 py-8">
      <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Go Back
      </Button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex items-center gap-2 mb-6">
          <Heart className="h-6 w-6 fill-red-500 text-red-500" />
          <h1 className="text-3xl font-bold">My Favorites</h1>
          <span className="text-muted-foreground">({favorites.length})</span>
        </div>

        {favoriteAnime.length === 0 ? (
          <div className="text-center py-12">
            <Heart className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground text-lg">
              You haven't added any favorites yet.
            </p>
            <p className="text-muted-foreground">
              Click the heart icon on any anime to add it to your favorites.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {favoriteAnime.map((anime, index) => (
              <AnimeCard key={anime.mal_id} anime={anime} index={index} />
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default FavoritesPage;