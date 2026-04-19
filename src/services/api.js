/**
 * TMDB API Service
 * Handles all API calls to The Movie Database (TMDB)
 * Get your free API key at: https://www.themoviedb.org/settings/api
 */

import axios from 'axios';
import * as mock from './mockData';

// ─── Configuration ───────────────────────────────────────────────────────────
const API_KEY = import.meta.env.VITE_TMDB_API_KEY || '24a6de1a3dd7a77c789edae05e58d940';
const BASE_URL = 'https://api.themoviedb.org/3';
const USE_MOCK = true; // Set to false to try real API
export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

// Poster sizes: w92, w154, w185, w342, w500, w780, original
export const POSTER_SIZES = {
  small: `${IMAGE_BASE_URL}/w185`,
  medium: `${IMAGE_BASE_URL}/w342`,
  large: `${IMAGE_BASE_URL}/w500`,
  original: `${IMAGE_BASE_URL}/original`,
};

// Backdrop sizes: w300, w780, w1280, original
export const BACKDROP_SIZES = {
  medium: `${IMAGE_BASE_URL}/w780`,
  large: `${IMAGE_BASE_URL}/w1280`,
  original: `${IMAGE_BASE_URL}/original`,
};

// ─── Axios Instance ───────────────────────────────────────────────────────────
const api = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
    language: 'en-US',
  },
});

// ─── Movie Endpoints ──────────────────────────────────────────────────────────

/** Helper to simulate network latency */
const delay = (ms = 400) => new Promise(res => setTimeout(res, ms));

/** Fetch currently trending movies (day/week) */
export const getTrending = async (timeWindow = 'week') => {
  if (USE_MOCK) {
    await delay();
    return { results: mock.movies.slice(0, 10), total_pages: 1, total_results: 10 };
  }
  return api.get(`/trending/movie/${timeWindow}`).then((r) => r.data);
};

/** Fetch movies now playing in theatres */
export const getNowPlaying = async (page = 1) => {
  if (USE_MOCK) {
    await delay();
    return { results: mock.movies.slice(10, 20), total_pages: 1, total_results: 10 };
  }
  return api.get('/movie/now_playing', { params: { page } }).then((r) => r.data);
};

/** Fetch popular movies */
export const getPopular = async (page = 1) => {
  if (USE_MOCK) {
    await delay();
    const start = (page - 1) * 20;
    return { 
      results: mock.movies.slice(start, start + 20), 
      total_pages: Math.ceil(mock.movies.length / 20), 
      total_results: mock.movies.length 
    };
  }
  return api.get('/movie/popular', { params: { page } }).then((r) => r.data);
};

/** Fetch top-rated movies */
export const getTopRated = async (page = 1) => {
  if (USE_MOCK) {
    await delay();
    return { results: [...mock.movies].sort((a, b) => b.vote_average - a.vote_average).slice(0, 20), total_pages: 1, total_results: 20 };
  }
  return api.get('/movie/top_rated', { params: { page } }).then((r) => r.data);
};

/** Fetch upcoming movies */
export const getUpcoming = async (page = 1) => {
  if (USE_MOCK) {
    await delay();
    return { results: mock.movies.slice(5, 15), total_pages: 1, total_results: 10 };
  }
  return api.get('/movie/upcoming', { params: { page } }).then((r) => r.data);
};

/** Fetch detailed info for a single movie */
export const getMovieDetails = async (movieId) => {
  if (USE_MOCK) {
    await delay();
    const movie = mock.movies.find(m => m.id === parseInt(movieId)) || mock.movies[0];
    return {
      ...movie,
      videos: { results: [{ key: 'dQw4w9WgXcQ', site: 'YouTube', type: 'Trailer' }] },
      credits: { cast: [{ name: 'John Doe', character: 'Hero' }, { name: 'Jane Smith', character: 'Villain' }] },
      similar: { results: mock.movies.slice(0, 5) },
      images: { backdrops: [{ file_path: movie.backdrop_path }] }
    };
  }
  return api
    .get(`/movie/${movieId}`, {
      params: { append_to_response: 'videos,credits,similar,images' },
    })
    .then((r) => r.data);
};

/** Search movies by query string (debounced from UI) */
export const searchMovies = async (query, page = 1) => {
  if (USE_MOCK) {
    await delay();
    const results = mock.movies.filter(m => 
      m.title.toLowerCase().includes(query.toLowerCase())
    );
    return { results, total_pages: 1, total_results: results.length };
  }
  return api.get('/search/movie', { params: { query, page } }).then((r) => r.data);
};

/** Fetch movies by genre */
export const getMoviesByGenre = async (genreId, page = 1) => {
  if (USE_MOCK) {
    await delay();
    const results = mock.movies.filter(m => m.genre_ids.includes(parseInt(genreId)));
    return { 
      results: results.slice((page-1)*20, page*20), 
      total_pages: Math.ceil(results.length / 20), 
      total_results: results.length 
    };
  }
  return api
    .get('/discover/movie', { params: { with_genres: genreId, page, sort_by: 'popularity.desc' } })
    .then((r) => r.data);
};

/** Fetch all available genres */
export const getGenres = async () => {
  if (USE_MOCK) {
    await delay();
    return mock.genres;
  }
  return api.get('/genre/movie/list').then((r) => r.data.genres);
};

/** Get YouTube trailer key for a movie */
export const getTrailerKey = (videos) => {
  if (!videos || !videos.results) return null;
  const trailer = videos.results.find(
    (v) => v.site === 'YouTube' && v.type === 'Trailer'
  );
  return trailer ? trailer.key : videos.results.find((v) => v.site === 'YouTube')?.key || null;
};
