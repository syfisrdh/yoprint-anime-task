import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { setDarkMode } from './store/uiSlice';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import ErrorBoundary from './components/ErrorBoundary';
import { Skeleton } from './components/ui/skeleton';

const LandingPage = lazy(() => import('./pages/LandingPage'));
const AnimeDetailPage = lazy(() => import('./pages/AnimeDetailPage'));
const FavoritesPage = lazy(() => import('./pages/FavoritesPage'));
const SearchResultsPage = lazy(() => import('./pages/SearchResultsPage'));

const darkMode = localStorage.getItem('darkMode') === 'true';
if (darkMode) {
  document.documentElement.classList.add('dark');
}

function App() {
  // Sync dark mode state with Redux
  useEffect(() => {
    store.dispatch(setDarkMode(darkMode));
  }, []);

  return (
    <Provider store={store}>
      <ErrorBoundary>
        <BrowserRouter>
          <div className="min-h-screen bg-background">
            <Navbar />
            <Suspense
              fallback={
                <div className="container mx-auto px-4 py-8">
                  <Skeleton className="h-96 w-full mb-8" />
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <Skeleton key={i} className="aspect-[2/3] w-full" />
                    ))}
                  </div>
                </div>
              }
            >
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/anime/:id" element={<AnimeDetailPage />} />
                <Route path="/favorites" element={<FavoritesPage />} />
                <Route path="/search" element={<SearchResultsPage />} />
              </Routes>
            </Suspense>
            <ScrollToTop />
          </div>
        </BrowserRouter>
      </ErrorBoundary>
    </Provider>
  );
}

export default App;