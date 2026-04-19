/**
 * mockData.js
 * Comprehensive mock dataset for the movie search app to bypass TMDB API connection issues.
 */

export const genres = [
  { id: 28, name: "Action" },
  { id: 12, name: "Adventure" },
  { id: 16, name: "Animation" },
  { id: 35, name: "Comedy" },
  { id: 80, name: "Crime" },
  { id: 99, name: "Documentary" },
  { id: 18, name: "Drama" },
  { id: 10751, name: "Family" },
  { id: 14, name: "Fantasy" },
  { id: 36, name: "History" },
  { id: 27, name: "Horror" },
  { id: 10402, name: "Music" },
  { id: 9648, name: "Mystery" },
  { id: 10749, name: "Romance" },
  { id: 878, name: "Science Fiction" },
  { id: 10770, name: "TV Movie" },
  { id: 53, name: "Thriller" },
  { id: 10752, name: "War" },
  { id: 37, name: "Western" }
];

export const movies = [
  {
    id: 1,
    title: "The Silent Galaxy",
    poster_path: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=500&q=80",
    backdrop_path: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1280&q=80",
    vote_average: 8.4,
    release_date: "2024-05-15",
    overview: "In a distant future where sound has become a legend, a young explorer discovers a transmission from an ancient Earth that could change everything.",
    genre_ids: [878, 12, 18],
  },
  {
    id: 2,
    title: "Neon Shadows",
    poster_path: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=500&q=80",
    backdrop_path: "https://images.unsplash.com/photo-1507670847602-3b68fcfb40a5?w=1280&q=80",
    vote_average: 7.9,
    release_date: "2024-06-22",
    overview: "A cyber-detective must hunt down a rogue AI that has started manifesting in the physical world of Neo-Tokyo.",
    genre_ids: [28, 80, 878],
  },
  {
    id: 3,
    title: "Emerald Secrets",
    poster_path: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&q=80",
    backdrop_path: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1280&q=80",
    vote_average: 7.2,
    release_date: "2023-11-10",
    overview: "A group of treasure hunters discovers a hidden civilization beneath the Amazon rainforest, but the locals aren't ready for visitors.",
    genre_ids: [12, 14, 18],
  },
  {
    id: 4,
    title: "The Last Orchestrator",
    poster_path: "https://images.image-tmdb.org/t/p/w500/1E5baAa99CidRSTT6pClT8pInRe.jpg", // Fallback TMDB
    backdrop_path: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=1280&q=80",
    vote_average: 9.1,
    release_date: "2024-01-05",
    overview: "A musical prodigy in a post-apocalyptic world uses the power of sound to rebuild what was lost.",
    genre_ids: [18, 10402, 14],
  },
  {
    id: 5,
    title: "Crimson Horizon",
    poster_path: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=500&q=80",
    backdrop_path: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1280&q=80",
    vote_average: 6.8,
    release_date: "2024-03-30",
    overview: "Survival becomes the only goal when a terraforming mission to Mars goes horribly wrong.",
    genre_ids: [28, 878, 53],
  },
  {
    id: 6,
    title: "Whispers of the Past",
    poster_path: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&q=80",
    vote_average: 7.5,
    release_date: "2023-09-12",
    overview: "A historical researcher uncovers a diary that proves a long-forgotten conspiracy about the founding of the city.",
    genre_ids: [36, 9648, 18],
  },
  {
    id: 7,
    title: "Midnight Run",
    poster_path: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500&q=80",
    vote_average: 8.0,
    release_date: "2024-02-14",
    overview: "Two strangers are thrown together in a high-stakes race across the country while being pursued by a mysterious agency.",
    genre_ids: [28, 35, 53],
  },
  {
    id: 8,
    title: "Under the Northern Lights",
    poster_path: "https://images.unsplash.com/photo-1483366759561-6ad70ff2fdb0?w=500&q=80",
    vote_average: 8.7,
    release_date: "2023-12-25",
    overview: "A heartwarming tale of a family rediscovering their bond during a snowy winter in the Arctic.",
    genre_ids: [18, 10751, 10749],
  }
];

// Add more mock movies for scrolling
for (let i = 9; i <= 30; i++) {
  movies.push({
    id: i,
    title: `Epic Journey ${i - 8}`,
    poster_path: `https://picsum.photos/500/750?random=${i}`,
    vote_average: parseFloat((Math.random() * 4 + 5).toFixed(1)),
    release_date: `2024-0${Math.floor(Math.random() * 9) + 1}-15`,
    overview: "A thrilling adventure that takes our heroes to places they never imagined possible. Every step is a new challenge.",
    genre_ids: [genres[i % genres.length].id, genres[(i+2) % genres.length].id],
  });
}
