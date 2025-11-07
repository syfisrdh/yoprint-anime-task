import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Heart, Star, Calendar, Tv, Users } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Skeleton } from '../components/ui/skeleton';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchAnimeDetails, toggleFavoriteAnime } from '../store/animeSlice';

const AnimeDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const animeId = id ? parseInt(id, 10) : 0;

  const { animeDetails, animeDetailsLoading, animeDetailsError, favorites } =
    useAppSelector((state) => state.anime);

  const anime = animeDetails[animeId];
  const loading = animeDetailsLoading[animeId] ?? false;
  const error = animeDetailsError[animeId];
  const isFavorite = favorites.includes(animeId);

  // Check if cached data is incomplete (missing images) - common with related anime from relations array
  const isIncomplete = anime && !anime.images?.jpg?.large_image_url && !anime.images?.jpg?.image_url;

  useEffect(() => {
    if (animeId) {
      /*
        Always fetch fresh data when navigating to detail page to ensures we get complete data including images, even if partial data exists in cache from relations.
        Check if we need to fetch: not currently loading AND (no data OR incomplete data)
      */
      const needsFetch = !loading && (!anime || isIncomplete);
      if (needsFetch) {
        dispatch(fetchAnimeDetails(animeId));
      }
    }
  }, [animeId, dispatch, loading, anime, isIncomplete]);

  const handleToggleFavorite = () => {
    // Use toggleFavoriteAnime to ensure anime data is saved
    if (anime) {
      dispatch(toggleFavoriteAnime({ animeId, anime }));
    } else {
      dispatch(toggleFavoriteAnime({ animeId }));
    }
  };

  // Show loading if actively loading OR if we have incomplete data such as missing images
  if (loading || isIncomplete) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Skeleton className="h-10 w-32" />
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <Skeleton className="aspect-[2/3] w-full" />
          <div className="space-y-4">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-24 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !anime) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Go Back
        </Button>
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">
            {error || 'Anime not found'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen"
    >
      <div className="container mx-auto px-4 py-8">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Go Back
        </Button>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-muted">
            {(() => {
              const imageUrl = anime.images?.jpg?.large_image_url || anime.images?.jpg?.image_url;
              return imageUrl ? (
                <img
                  src={imageUrl}
                  alt={anime.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                  No Image Available
                </div>
              );
            })()}
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex items-start justify-between mb-4">
                <h1 className="text-4xl font-bold">{anime.title}</h1>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleToggleFavorite}
                >
                  <Heart
                    className={`h-6 w-6 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`}
                  />
                </Button>
              </div>
              {anime.title_english && anime.title_english !== anime.title && (
                <p className="text-xl text-muted-foreground mb-2">
                  {anime.title_english}
                </p>
              )}
              {anime.title_japanese && (
                <p className="text-lg text-muted-foreground mb-4">
                  {anime.title_japanese}
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-4">
              {anime.score && (
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{anime.score.toFixed(1)}</span>
                  <span className="text-muted-foreground">/ 10</span>
                </div>
              )}
              {anime.year && (
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  <span>{anime.year}</span>
                </div>
              )}
              {anime.episodes && (
                <div className="flex items-center gap-2">
                  <Tv className="h-5 w-5" />
                  <span>{anime.episodes} episodes</span>
                </div>
              )}
              {anime.popularity && (
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  <span>#{anime.popularity} popular</span>
                </div>
              )}
            </div>

            {anime.genres && anime.genres.length > 0 && (
              <div>
                <h3 className="font-semibold mb-2">Genres</h3>
                <div className="flex flex-wrap gap-2">
                  {anime.genres.map((genre) => (
                    <span
                      key={genre.mal_id}
                      className="px-3 py-1 bg-secondary rounded-full text-sm"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {anime.status && (
              <div>
                <h3 className="font-semibold mb-2">Status</h3>
                <p>{anime.status}</p>
              </div>
            )}

            {anime.rating && (
              <div>
                <h3 className="font-semibold mb-2">Rating</h3>
                <p>{anime.rating}</p>
              </div>
            )}
          </div>
        </div>

        {anime.synopsis && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Synopsis</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                {anime.synopsis}
              </p>
            </CardContent>
          </Card>
        )}

        {anime.studios && anime.studios.length > 0 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Studios</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {anime.studios.map((studio) => (
                  <span
                    key={studio.mal_id}
                    className="px-3 py-1 bg-secondary rounded-full text-sm"
                  >
                    {studio.name}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

      </div>
    </motion.div>
  );
};

export default AnimeDetailPage;