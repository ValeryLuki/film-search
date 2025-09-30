import React, { createContext, useState } from "react";

export const MoviesContext = createContext();

export function MoviesProvider({ children }) {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [searched, setSearched] = useState(false);

  return (
    <MoviesContext.Provider value={{ movies, setMovies, query, setQuery, searched, setSearched }}>
      {children}
    </MoviesContext.Provider>
  );
}
