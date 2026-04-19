# CineVerse — Modern Movie Discovery App

CineVerse is a premium, high-performance movie search and discovery platform built with **React** and **Vite**. It features a stunning, dark-themed UI with glassmorphism effects, cinematic animations, and a seamless user experience.

![CineVerse Preview](https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&q=80)

## ✨ Features

- 🎬 **Dynamic Discovery**: Browse trending, popular, top-rated, and upcoming movies with high-quality posters.
- 🔍 **Global Search**: Instantly find any movie using the smart search bar with debounced input.
- 🎭 **Genre Filtering**: Explore movies by category (Action, Sci-Fi, Drama, etc.) with interactive filter chips.
- ✨ **Premium UI/UX**: Dark mode by default, featuring glassmorphism cards, smooth hover effects, and skeleton loaders for a polished feel.
- ❤️ **Personal Collections**: Add movies to your Watchlist or Favorites for easy access.
- 📱 **Fully Responsive**: Optimized for desktop, tablet, and mobile viewing.
- 🛡️ **Offline Resilience**: Built-in mock data fallback to ensure the app remains fully functional even when external APIs (like TMDB) are unreachable.

## 🚀 Tech Stack

- **Frontend**: React 18, Vite
- **Styling**: Vanilla CSS (CSS Modules)
- **Routing**: React Router 6
- **State Management**: React Context API
- **Icons**: Lucide React / SVG
- **Data Fetching**: Axios with custom `useFetch` hook

## 🛠️ Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/cineverse.git
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. (Optional) Set up your TMDB API Key in a `.env` file:
   ```env
   VITE_TMDB_API_KEY=your_api_key_here
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## 📡 API vs. Mock Data

CineVerse is designed to be highly reliable.
- **Real-time Data**: By default, it can fetch real-time data from The Movie Database (TMDB).
- **Mock Fallback**: If the API is unreachable or rate-limited, the app seamlessly transitions to a robust internal mock dataset, ensuring images and movie info are always visible.

---

Built with ❤️ by [Your Name]
