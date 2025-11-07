# 🎬 YoPrintAnime - Anime Discovery Platform

A modern, feature-rich React application for discovering and exploring anime using the Jikan API. Built with TypeScript, Redux Toolkit, and a beautiful, responsive UI.

![React](https://img.shields.io/badge/React-19.1.1-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-blue)
![Redux Toolkit](https://img.shields.io/badge/Redux%20Toolkit-2.10.1-purple)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4.0-38bdf8)

## 📋 Table of Contents

- [Features](#-features)
- [Wow Features](#-wow-features)
- [Bonus Implementations](#-bonus-implementations)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Architecture](#-architecture)
- [Getting Started](#-getting-started)
- [Technical Excellence](#-technical-excellence)
- [User Experience](#-user-experience)
- [API Rate Limiting](#-api-rate-limiting)
- [Scripts](#-scripts)

## ✨ Features

### Core Features

- 🔍 **Smart Search System**
  - Real-time search with 250ms debouncing
  - Search dropdown with preview (shows first 3 results)
  - Dedicated search results page with pagination
  - Request cancellation to prevent race conditions

- 📺 **Anime Discovery**
  - Latest anime banner carousel (auto-sliding)
  - Trending anime section
  - Popular anime section
  - Most watched anime section
  - Infinite scroll pagination for all sections

- 📄 **Anime Details**
  - Comprehensive anime information
  - High-quality images with fallbacks
  - Genre and studio information
  - Synopsis and ratings
  - Smooth page transitions

- ❤️ **Favorites System**
  - Add/remove favorites with heart icon
  - Persistent storage using localStorage
  - Favorites page with count badge
  - Smart data fetching for favorited anime

- 🌓 **Dark Mode**
  - System-aware dark mode toggle
  - Persistent theme preference
  - Smooth theme transitions

- 📱 **Fully Responsive**
  - Mobile-first design
  - Adaptive layouts for all screen sizes
  - Touch-friendly interactions

## 🎨 Wow Features

### 1. **Intelligent Request Throttling System**
- **Automatic Rate Limit Management**: Custom-built request throttler that respects Jikan API limits (3 requests/second, 60/minute)
- **Request Queue**: All API requests are queued and processed sequentially
- **Exponential Backoff**: Automatic retry with exponential backoff for 429 errors (Too Many Requests)
- **Smart Staggering**: Initial page load requests are staggered to prevent rate limiting
- **Zero Configuration**: Works automatically without any manual intervention

### 2. **Advanced Search Dropdown**
- **Live Preview**: See search results instantly as you type
- **Smart Display**: Shows first 3 results with thumbnails, ratings, and years
- **Quick Navigation**: Click any result to go directly to anime details
- **View More Button**: Seamlessly navigate to full search results page
- **Click-Outside Detection**: Automatically closes when clicking outside
- **Loading States**: Shows "Searching..." while fetching results

### 3. **Auto-Sliding Banner Carousel**
- **Smooth Animations**: Framer Motion powered transitions
- **Auto-Play**: Automatically cycles through latest anime
- **Interactive Controls**: Manual navigation with arrows and dots
- **Pause on Hover**: Stops auto-play when user hovers
- **Gradient Overlays**: Beautiful visual effects for text readability

### 4. **Smart Favorites System**
- **Cross-List Detection**: Finds favorited anime across all lists (popular, trending, search, etc.)
- **Automatic Data Fetching**: Fetches complete anime data when favoriting from cards
- **Persistent Storage**: Saves favorites to localStorage
- **Badge Counter**: Shows favorite count in navbar
- **Instant Updates**: UI updates immediately when toggling favorites

### 5. **Skeleton Loading States**
- **Beautiful Skeletons**: Custom skeleton loaders matching the actual content layout
- **Progressive Loading**: Shows skeletons while fetching data
- **Smooth Transitions**: Fade-in animations when content loads
- **Staggered Animations**: Cards animate in sequence for visual appeal

### 6. **Error Boundary & Recovery**
- **Global Error Handling**: React Error Boundary catches unexpected errors
- **Graceful Degradation**: App continues working even if one component fails
- **User-Friendly Messages**: Clear error messages with recovery options
- **Network Error Handling**: Specific handling for API failures

## 🎁 Bonus Implementations

### 1. **Scroll to Top Button**
- Appears when user scrolls down 300px
- Smooth scroll animation
- Framer Motion powered entrance/exit animations

### 2. **Image Fallback System**
- Handles missing images gracefully
- Shows "No Image Available" placeholder
- Works across all components (cards, banners, details)

### 3. **Performance Optimizations**
- `React.memo` for component memoization
- `useMemo` for expensive computations
- Lazy loading for route components
- Code splitting for optimal bundle size

### 4. **SEO Optimization**
- Proper page titles
- Meta descriptions ready
- Semantic markup
- Clean URL structure

## 🛠 Tech Stack

### Core
- **React** - Latest React with concurrent features
- **TypeScript** - Latest type-safe development
- **Vite** - Latest build tool

### State Management
- **Redux Toolkit** - Modern Redux with best practices
- **React Redux** - React bindings for Redux

### Routing
- **React Router DOM** - Client-side routing

### UI & Styling
- **TailwindCSS v3** - Utility-first CSS framework
- **ShadCN UI** - High quality component library
- **Framer Motion** - Production-ready motion library
- **Lucide React** - Beautiful icon library

### Additional Libraries
- **clsx** - Conditional className utility
- **tailwind-merge** - Merge Tailwind classes intelligently
- **class-variance-authority** - Component variant management
- **Radix UI** - Accessible component primitives for shadcn

## 📁 Project Structure

```
my-app/
├── src/
│   ├── components/
│   │   ├── ui/              # ShadCN UI components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   └── skeleton.tsx
│   │   ├── AnimeCard.tsx
│   │   ├── AnimeCardSkeleton.tsx
│   │   ├── AnimeSection.tsx
│   │   ├── BannerCarousel.tsx
│   │   ├── ErrorBoundary.tsx
│   │   ├── Navbar.tsx
│   │   └── ScrollToTop.tsx
│   ├── pages/
│   │   ├── AnimeDetailPage.tsx
│   │   ├── FavoritesPage.tsx
│   │   ├── LandingPage.tsx
│   │   └── SearchResultsPage.tsx
│   ├── services/
│   │   ├── jikanApi.ts      # API service layer
│   │   └── requestThrottler.ts  # Rate limiting system
│   ├── store/
│   │   ├── animeSlice.ts    # Anime state management
│   │   ├── uiSlice.ts       # UI state management
│   │   ├── store.ts         # Redux store configuration
│   │   └── hooks.ts         # Typed Redux hooks
│   ├── lib/
│   │   └── utils.ts         # Utility functions
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
├── index.html
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── vite.config.ts
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd yoprint-anime-task
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:4000`

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 🎯 Technical Excellence

### Error Handling

#### Network Errors
- **Automatic Retry**: Failed requests are retried with exponential backoff
- **User Feedback**: Clear error messages displayed to users
- **Graceful Degradation**: App continues functioning even when some requests fail

#### Rate Limiting
- **Automatic Detection**: Detects 429 (Too Many Requests) responses
- **Smart Queuing**: Requests are queued and processed at safe intervals
- **Retry Logic**: Automatically retries after appropriate delays
- **User Notification**: Console warnings for rate limit issues

#### Invalid API Responses
- **Type Safety**: TypeScript interfaces ensure data structure validation
- **Optional Chaining**: Safe property access prevents crashes
- **Fallback Values**: Default values for missing data
- **Null Checks**: Comprehensive null/undefined handling

### Race Condition Handling

#### Request Cancellation
- **AbortController**: Search requests are cancelled when new searches are initiated
- **Debouncing**: 250ms debounce prevents excessive API calls
- **State Cleanup**: Proper cleanup of pending requests

#### Concurrent Requests
- **Request Queue**: Sequential processing prevents race conditions
- **State Synchronization**: Redux ensures consistent state updates
- **Loading States**: Prevents duplicate requests while loading

### Data Management

#### Caching Strategy
- **Redux Store**: Centralized state management
- **LocalStorage**: Persistent favorites storage
- **Smart Fetching**: Only fetches when data is missing or incomplete

#### Data Completeness
- **Incomplete Data Detection**: Automatically detects and fetches missing data
- **Image Fallbacks**: Handles missing images gracefully
- **Progressive Enhancement**: Shows available data while fetching complete information

## 💫 User Experience

### Creative UI

- **Gradient Branding**: Eye-catching purple-to-pink gradient logo
- **Smooth Animations**: Framer Motion powered transitions throughout
- **Hover Effects**: Interactive card hover states with image zoom
- **Modern Design**: Clean, minimalist design with ShadCN components
- **Visual Hierarchy**: Clear typography and spacing

### Loading States

- **Skeleton Loaders**: Beautiful skeleton screens matching content layout
- **Progressive Loading**: Content appears as it loads
- **Loading Indicators**: Clear feedback during data fetching
- **Smooth Transitions**: Fade-in animations when content appears

### Empty States

- **Helpful Messages**: Clear, friendly messages when no results found
- **Visual Icons**: Heart icons and illustrations for empty states
- **Action Guidance**: Instructions on how to use features
- **No Results Handling**: Specific messages for search with no results

### Mobile Responsiveness

- **Responsive Grid**: Adapts from 2 columns (mobile) to 6 columns (desktop)
- **Touch-Friendly**: Large touch targets for mobile devices
- **Adaptive Navbar**: Logo shortens to "YPA" on small screens
- **Mobile-First**: Designed for mobile, enhanced for desktop
- **Flexible Layouts**: All components adapt to screen size

### Additional UX Features

- **Keyboard Navigation**: Full keyboard support
- **Focus Management**: Proper focus handling for accessibility
- **Smooth Scrolling**: Native smooth scroll behavior
- **Visual Feedback**: Clear feedback for all user actions
- **Error Recovery**: Easy recovery from error states

## 🔒 API Rate Limiting

### Implementation

The app includes a sophisticated **Request Throttler** (`src/services/requestThrottler.ts`) that:

1. **Queues Requests**: All API requests go through a queue
2. **Enforces Delays**: 400ms minimum delay between requests (respects 3/sec limit)
3. **Tracks Limits**: Monitors 60 requests per minute limit
4. **Auto-Retry**: Retries failed requests with exponential backoff
5. **Staggered Loading**: Initial page load requests are staggered (500ms intervals)

### Rate Limits Respected

- ✅ **3 requests per second**
- ✅ **60 requests per minute**
- ✅ **Unlimited daily requests**

### Features

- Automatic queue management
- Request prioritization
- Error recovery
- Console logging for debugging

## 📜 Scripts

- `npm run dev` - Start development server (port 4000)
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎓 Key Learnings & Best Practices

### State Management
- Redux Toolkit for predictable state updates
- Typed hooks for type safety
- Normalized state structure

### Performance
- Code splitting with lazy loading
- Component memoization
- Efficient re-renders

### Type Safety
- Full TypeScript coverage
- Strict type checking
- Interface definitions for API responses

### Code Organization
- Clear separation of concerns (MVC)
- Reusable components
- Service layer abstraction

## 📝 License

This project is for educational purposes.

## 🙏 Acknowledgments

- **Jikan API** - Free, open-source MyAnimeList API
- **ShadCN UI** - Beautiful component library
- **Framer Motion** - Animation library
- **React Team** - Amazing framework

---

**Built with ❤️ using React, TypeScript, and Redux Toolkit**