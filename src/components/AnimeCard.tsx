import { memo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Star } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import type { Anime } from '../services/jikanApi';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { toggleFavoriteAnime } from '../store/animeSlice';

interface AnimeCardProps {
  anime: Anime;
  index?: number;
}

const AnimeCard = memo(({ anime, index = 0 }: AnimeCardProps) => {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector((state) => state.anime.favorites);
  const isFavorite = favorites.includes(anime.mal_id);

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Use toggleFavoriteAnime to ensure anime data is saved
    dispatch(toggleFavoriteAnime({ animeId: anime.mal_id, anime }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Link to={`/anime/${anime.mal_id}`}>
        <Card className="group overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer h-full">
          <div className="relative aspect-[2/3] overflow-hidden bg-muted">
            {(() => {
              const imageUrl = anime.images?.jpg?.large_image_url || anime.images?.jpg?.image_url;
              return imageUrl ? (
                <img
                  src={imageUrl}
                  alt={anime.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  loading="lazy"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xs">
                  No Image
                </div>
              );
            })()}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2 bg-background/80 hover:bg-background"
              onClick={handleToggleFavorite}
            >
              <Heart
                className={`h-5 w-5 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`}
              />
            </Button>
            {anime.score && (
              <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-background/80 px-2 py-1 rounded-md">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-semibold">{anime.score.toFixed(1)}</span>
              </div>
            )}
          </div>
          <CardContent className="p-4">
            <h3 className="font-semibold line-clamp-2 group-hover:text-primary transition-colors">
              {anime.title}
            </h3>
            {anime.year && (
              <p className="text-sm text-muted-foreground mt-1">{anime.year}</p>
            )}
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
});

AnimeCard.displayName = 'AnimeCard';

export default AnimeCard;