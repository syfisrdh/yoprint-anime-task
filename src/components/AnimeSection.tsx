import { memo } from 'react';
import AnimeCard from './AnimeCard';
import AnimeCardSkeleton from './AnimeCardSkeleton';
import type { Anime } from '../services/jikanApi';

interface AnimeSectionProps {
  title: string;
  anime: Anime[];
  loading: boolean;
  error: string | null;
  onLoadMore?: () => void;
  hasMore?: boolean;
}

const AnimeSection = memo(({
  title,
  anime,
  loading,
  error,
  onLoadMore,
  hasMore,
}: AnimeSectionProps) => {
  if (error) {
    return (
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">{title}</h2>
        <div className="text-center py-8 text-muted-foreground">
          <p>Error: {error}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold mb-6">{title}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {loading && anime.length === 0
          ? Array.from({ length: 6 }).map((_, i) => <AnimeCardSkeleton key={i} />)
          : anime.map((item, index) => (
              <AnimeCard key={item.mal_id} anime={item} index={index} />
            ))}
      </div>
      {hasMore && !loading && onLoadMore && (
        <div className="text-center mt-6">
          <button
            onClick={onLoadMore}
            className="px-6 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
          >
            Load More
          </button>
        </div>
      )}
      {loading && anime.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 mt-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <AnimeCardSkeleton key={i} />
          ))}
        </div>
      )}
    </section>
  );
});

AnimeSection.displayName = 'AnimeSection';

export default AnimeSection;