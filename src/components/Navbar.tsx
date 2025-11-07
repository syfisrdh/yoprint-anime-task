import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Moon, Sun, Heart, ChevronRight } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { searchAnime, clearSearch } from '../store/animeSlice';
import { toggleDarkMode } from '../store/uiSlice';
import type { Anime } from '../services/jikanApi';

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const darkMode = useAppSelector((state) => state.ui.darkMode);
  const favorites = useAppSelector((state) => state.anime.favorites);
  const { searchResults, searchLoading } = useAppSelector((state) => state.anime);

  // Debounced search
  useEffect(() => {
    if (searchQuery.trim() === '') {
      dispatch(clearSearch());
      setShowDropdown(false);
      return;
    }

    const timer = setTimeout(() => {
      dispatch(searchAnime({ query: searchQuery, page: 1 }));
      setShowDropdown(true);
    }, 250);

    return () => clearTimeout(timer);
  }, [searchQuery, dispatch]);

  // Close dropdown when clicking outside of the dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Show dropdown when search results are available
  useEffect(() => {
    if (searchResults.length > 0 && searchQuery.trim() !== '') {
      setShowDropdown(true);
    }
  }, [searchResults, searchQuery]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleToggleDarkMode = () => {
    dispatch(toggleDarkMode());
  };

  const handleViewMore = () => {
    setShowDropdown(false);
    const query = searchQuery.trim();
    if (query) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
    }
    setSearchQuery('');
  };

  const handleAnimeClick = () => {
    setShowDropdown(false);
    setSearchQuery('');
  };

  // Show only first 3 results in dropdown
  const displayResults = searchResults.slice(0, 3);
  const hasMoreResults = searchResults.length > 3;

  const [isSmallScreen, setIsSmallScreen] = useState(false);

  // Check Screen Size
  useEffect(() => {
    const checkScreen = () => setIsSmallScreen(window.innerWidth < 640);
    checkScreen();
    window.addEventListener('resize', checkScreen);
    return () => window.removeEventListener('resize', checkScreen);
  }, []);

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            {isSmallScreen ? 'YPA' : 'YoPrintAnime'}
          </span>
        </Link>

        <div className="flex-1 max-w-xl mx-8">
          <div className="relative" ref={searchRef}>
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground z-10" />
            <Input
              type="text"
              placeholder="Search anime..."
              value={searchQuery}
              onChange={handleSearchChange}
              onFocus={() => {
                if (searchResults.length > 0 && searchQuery.trim() !== '') {
                  setShowDropdown(true);
                }
              }}
              className="pl-10"
            />
            
            {/* Search Results Dropdown */}
            {showDropdown && searchQuery.trim() !== '' && (
              <Card className="absolute top-full mt-2 w-full z-50 max-h-[500px] overflow-y-auto shadow-lg">
                <div className="p-2">
                  {searchLoading ? (
                    <div className="p-4 text-center text-muted-foreground">
                      Searching...
                    </div>
                  ) : displayResults.length > 0 ? (
                    <>
                      {displayResults.map((anime: Anime) => (
                        <Link
                          key={anime.mal_id}
                          to={`/anime/${anime.mal_id}`}
                          onClick={handleAnimeClick}
                        >
                          <div className="flex items-center gap-3 p-3 hover:bg-accent rounded-md cursor-pointer transition-colors">
                            <div className="relative w-16 h-24 flex-shrink-0 overflow-hidden rounded bg-muted">
                              {anime.images?.jpg?.small_image_url || anime.images?.jpg?.image_url ? (
                                <img
                                  src={anime.images.jpg.small_image_url || anime.images.jpg.image_url}
                                  alt={anime.title}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-xs text-muted-foreground">
                                  No Image
                                </div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold truncate">{anime.title}</h4>
                              {anime.year && (
                                <p className="text-sm text-muted-foreground">{anime.year}</p>
                              )}
                              {anime.score && (
                                <p className="text-sm text-muted-foreground">
                                  ⭐ {anime.score.toFixed(1)}
                                </p>
                              )}
                            </div>
                            <ChevronRight className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                          </div>
                        </Link>
                      ))}
                      {hasMoreResults && (
                        <div className="p-2 border-t">
                          <Button
                            variant="outline"
                            className="w-full"
                            onClick={handleViewMore}
                          >
                            View More ({searchResults.length} results)
                          </Button>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="p-4 text-center text-muted-foreground">
                      No anime found
                    </div>
                  )}
                </div>
              </Card>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link to="/favorites">
            <Button variant="ghost" size="icon" className="relative">
              <Heart className="h-5 w-5" />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </Button>
          </Link>
          <Button variant="ghost" size="icon" onClick={handleToggleDarkMode}>
            {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

