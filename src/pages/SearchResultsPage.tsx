import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';
import AnimeCard from '../components/AnimeCard';
import AnimeCardSkeleton from '../components/AnimeCardSkeleton';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { searchAnime } from '../store/animeSlice';

const SearchResultsPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const dispatch = useAppDispatch();
  
  const { searchResults, searchLoading, searchError, searchPage, searchHasMore } = useAppSelector(
    (state) => state.anime
  );

  useEffect(() => {
    if (query.trim() !== '') {
      dispatch(searchAnime({ query, page: 1 }));
    }
  }, [query, dispatch]);

  const handleLoadMore = () => {
    if (query.trim() !== '') {
      dispatch(searchAnime({ query, page: searchPage + 1 }));
    }
  };

  return (
    <div className="min-h-screen">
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
          <h1 className="text-3xl font-bold mb-6">
            Search Results for "{query}"
          </h1>

          {searchError ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">
                Error: {searchError}
              </p>
            </div>
          ) : searchResults.length === 0 && !searchLoading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">
                No anime found matching your search.
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                {searchLoading && searchResults.length === 0
                  ? Array.from({ length: 12 }).map((_, i) => (
                      <AnimeCardSkeleton key={i} />
                    ))
                  : searchResults.map((anime, index) => (
                      <AnimeCard key={anime.mal_id} anime={anime} index={index} />
                    ))}
              </div>

              {searchHasMore && !searchLoading && (
                <div className="text-center mt-8">
                  <Button onClick={handleLoadMore} variant="outline">
                    Load More
                  </Button>
                </div>
              )}

              {searchLoading && searchResults.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 mt-4">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <AnimeCardSkeleton key={i} />
                  ))}
                </div>
              )}
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default SearchResultsPage;