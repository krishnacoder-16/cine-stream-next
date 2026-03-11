"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { getPopularMovies, searchMovies } from "../api/tmdb";
import MovieGrid from "./MovieGrid";
import Navbar from "./Navbar";
import Loader from "./Loader";
import useDebounce from "../hooks/useDebounce";
import MoodMatcher from "./MoodMatcher";

export default function MovieFeed({ initialMovies }) {
  const [movies, setMovies] = useState(initialMovies || []);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const debouncedQuery = useDebounce(query, 500);

  // When query changes, reset everything
  useEffect(() => {
    // Only reset if we actually have a query, otherwise we keep the initial movies
    if (debouncedQuery !== "") {
      setMovies([]);
      setPage(1);
      setHasMore(true);
    } else {
        // If query is cleared, reset to page 1 of initial movies
        setMovies(initialMovies || []);
        setPage(1);
        setHasMore(true);
    }
  }, [debouncedQuery, initialMovies]);

  // Fetch movies when query or page changes (if not initial render)
  useEffect(() => {
    const fetchMovies = async () => {
      // Don't fetch on mount if there's no query and we are on page 1
      // Server Component already passed initialMovies for page 1!
      if (!debouncedQuery && page === 1) return;

      setLoading(true);
      try {
        let data;
        if (debouncedQuery) {
          data = await searchMovies(debouncedQuery, page);
        } else {
          data = await getPopularMovies(page);
        }

        setMovies((prev) => {
          if (page === 1) return data.results;
          return [...prev, ...data.results];
        });

        setHasMore(data.page < data.total_pages);
      } catch (error) {
        console.error("Error fetching movies:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [debouncedQuery, page]);

  const handleSearch = (newQuery) => {
    setQuery(newQuery);
  };

  const handleMoodSuggestion = (suggestedTitle) => {
    setQuery(suggestedTitle);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Infinite Scroll Observer
  const observer = useRef();
  const lastElementRef = useCallback((node) => {
    if (loading) return;

    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasMore) {
        setPage((prevPage) => prevPage + 1);
      }
    });

    if (node) observer.current.observe(node);
  }, [loading, hasMore]);

  return (
    <div className="bg-black min-h-screen pb-10">
      {/* Navbar */}
      <Navbar onSearch={handleSearch} />

      {/* Mood Matcher AI Feature */}
      <div className="px-10 mt-6">
        <MoodMatcher onSuggestion={handleMoodSuggestion} />
      </div>

      {/* Page Title */}
      <h2 className="text-white text-3xl font-bold px-10 mt-6">
        {debouncedQuery ? `Search Results for "${debouncedQuery}"` : "Popular Movies"}
      </h2>

      {/* Content */}
      <MovieGrid movies={movies} />

      {/* Loading Indicator */}
      {loading && <Loader />}

      {/* Intersection Observer Sentinel */}
      {!loading && hasMore && (
        <div ref={lastElementRef} className="h-10 w-full" />
      )}

      {!hasMore && movies.length > 0 && (
        <p className="text-center text-gray-500 mt-8 mb-4">No more movies to load.</p>
      )}
    </div>
  );
}
