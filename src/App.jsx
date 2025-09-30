import React, { useContext } from "react";
import StarryBackground from "./components/Background/StarryBackground";
import SearchBar from "./components/Movies/SearchBar";
import MovieList from "./components/Movies/MovieList";
import { MoviesProvider, MoviesContext } from "./components/Movies/MoviesContext";
import "./App.css";

const API_KEY = "de74e5e2";

function AppContent() {
  const { query, setQuery, movies, setMovies, searched, setSearched } = useContext(MoviesContext);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setSearched(true);

    try {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}&type=movie`
      );
      const data = await res.json();
      if (data.Search) setMovies(data.Search);
      else setMovies([]);
    } catch (error) {
      console.error(error);
      setMovies([]);
    }
  };

  return (
    <div className="app">
      <StarryBackground />
      <div className="content">
        <h1 className="title">Movie Search</h1>
        <SearchBar onSearch={handleSearch} />

        {searched && (
          movies.length > 0 ? (
            <MovieList />
          ) : (
            <p className="not-found">No results found</p>
          )
        )}
      </div>
    </div>
  );
}

function App() {
  return (
    <MoviesProvider>
      <AppContent />
    </MoviesProvider>
  );
}

export default App;
