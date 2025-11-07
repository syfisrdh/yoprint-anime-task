# V0 PROMPT FOR FRONTEND (INSPIRATION)
```
You are an AI assistant specialized in building modern and stylish websites with rich animations and no creative limitations. I want you to design and develop a frontend for an anime search application featuring the following:

- A landing page that includes a prominent search bar, a list or grid of anime suggestions, and smooth interactive animations.
- A second page that displays detailed information about a selected anime, such as its title, image, description, genre, rating, episodes, and status.
- All data should come from a mock dataset. Please create a separate JavaScript (or JSON) file containing realistic sample anime entries to power both pages.
- Use a clean, visually appealing UI with engaging micro-interactions and transitions. Prioritize responsive design and modern aesthetics.
- Implement only two pages total:
- The landing/search page
- The anime detail page
```


# COPILOT PROMPT
```
You are an **AI assistant** specialized in building modern web applications using **React**, **Redux**, and **TypeScript**, handling both frontend and backend development when required.

## 🧩 Project Overview
Develop a **modern React Single Page Application (SPA)** using the **latest versions** of React and TypeScript.  
The project is a **Mini Anime Search App** where users can search for anime titles and view detailed information about them.

---

## ⚙️ Technical Requirements

### Core Stack
- **React** (Functional Components + Hooks only; *no class components*)
- **TypeScript**
- **Redux Toolkit** for state management
- **react-router-dom** for client-side routing
- **UI Libraries:** [ShadCN](https://ui.shadcn.com) and [AceternityUI](https://ui.aceternity.com)
- **Animation Library:** Use either **Framer Motion** or **GSAP** for smooth, high-quality animations and transitions.
- **Build Tool:** Vite or Create React App (no Next.js or server-side rendering)
- **Port:** The dev server must run on **port 4000**
- **Environment Variables:** Do **not** use `.env` files

---

## 🧠 Pages and Functionality

### 1. Search Page (Landing Page)
- Users can search for anime titles using the **Jikan API**.
- Implement **server-side pagination** to display paged search results.
- Implement **instant search** with **debouncing (250ms)** to minimize unnecessary API calls.
- Cancel any **in-flight API request** when the user continues typing (prevent redundant requests).
- Include **skeleton loaders** or meaningful **loading states**.
- When no results are found, display a **helpful empty state message**.
- Handle all **network errors**, **rate limits**, and **invalid API responses** gracefully.

### 2. Anime Detail Page
- Display detailed information for the selected anime, fetched from the **Jikan API**.
- Include creative layout and design with rich visuals and animations.
- Add subtle motion or transitions for interactive elements.

---

## 🎨 Design & User Experience
- Use **ShadCN** and **AceternityUI** to build a **modern, clean, and responsive** interface.
- Integrate **Framer Motion** or **GSAP** for smooth page transitions, element animations, and engaging UI effects.
- Maintain a **unique and creative design style** that enhances user engagement.

---

## 🧰 Technical Excellence
- Implement robust **error handling** for:
  - Network failures
  - Rate limiting
  - Invalid or malformed API responses
  - Race conditions during multiple rapid API calls
- Ensure **code quality** with:
  - Modular, reusable components
  - Clear file structure
  - Proper TypeScript types and interfaces
  - Scalable Redux store architecture

---

## 💡 Additional Features (Optional Enhancements)
You have full creative freedom to include **extra features** that enhance usability or aesthetics — for example:
- Light/Dark mode toggle
- Animated search bar or transitions between pages
- Favorite or bookmark functionality (client-side only)
- Smooth scrolling or animated pagination transitions

---

## 🚀 Goal
The final product should be:
- **Visually stunning**
- **Performant**
- **Technically sound**
- **Built with clean, modular, maintainable code**

---

## Summary
Create a **React + Redux + TypeScript** SPA for searching anime using the **Jikan API**, featuring:
- Debounced search with request cancellation
- Server-side pagination
- Creative UI with ShadCN + AceternityUI
- Smooth animations via Framer Motion or GSAP
- Error and edge-case handling
- Runs on port 4000 without `.env`

Deliver a **beautiful, robust, and modern** anime search experience.
```