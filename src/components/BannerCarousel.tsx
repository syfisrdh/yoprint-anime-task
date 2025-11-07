import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { Button } from './ui/button';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchLatestAnime } from '../store/animeSlice';

const BannerCarousel = () => {
  const dispatch = useAppDispatch();
  const { latestAnime, latestAnimeLoading } = useAppSelector((state) => state.anime);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    // Delay initial request to be the first in the queue
    const timer = setTimeout(() => {
      dispatch(fetchLatestAnime(10));
    }, 0);
    
    return () => clearTimeout(timer);
  }, [dispatch]);

  useEffect(() => {
    if (latestAnime.length === 0 || !isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % latestAnime.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [latestAnime.length, isAutoPlaying]);

  const goToPrevious = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + latestAnime.length) % latestAnime.length);
  };

  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % latestAnime.length);
  };

  const goToSlide = (index: number) => {
    setIsAutoPlaying(false);
    setCurrentIndex(index);
  };

  if (latestAnimeLoading || latestAnime.length === 0) {
    return (
      <div className="relative w-full h-[500px] bg-muted animate-pulse rounded-lg" />
    );
  }

  const currentAnime = latestAnime[currentIndex];

  return (
    <div
      className="relative w-full h-[500px] rounded-lg overflow-hidden"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${currentAnime.images?.jpg?.large_image_url || currentAnime.images?.jpg?.image_url || ''})`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>

          <div className="relative z-10 h-full flex items-center">
            <div className="container mx-auto px-4 max-w-2xl">
              <motion.div
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <h1 className="text-4xl md:text-5xl font-bold mb-4 line-clamp-2">
                  {currentAnime.title}
                </h1>
                {currentAnime.synopsis && (
                  <p className="text-muted-foreground mb-6 line-clamp-3">
                    {currentAnime.synopsis}
                  </p>
                )}
                <div className="flex items-center gap-4 mb-6">
                  {currentAnime.score && (
                    <div className="flex items-center gap-1">
                      <span className="text-2xl font-bold">{currentAnime.score.toFixed(1)}</span>
                      <span className="text-muted-foreground">/ 10</span>
                    </div>
                  )}
                  {currentAnime.year && (
                    <span className="text-muted-foreground">{currentAnime.year}</span>
                  )}
                </div>
                <Link to={`/anime/${currentAnime.mal_id}`}>
                  <Button size="lg" className="gap-2">
                    <Play className="h-5 w-5" />
                    View Details
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-background/50 hover:bg-background/80"
        onClick={goToPrevious}
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-background/50 hover:bg-background/80"
        onClick={goToNext}
      >
        <ChevronRight className="h-6 w-6" />
      </Button>

      {/* Dots indicator at the bottom of the banner */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {latestAnime.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentIndex ? 'w-8 bg-primary' : 'w-2 bg-muted-foreground/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default BannerCarousel;