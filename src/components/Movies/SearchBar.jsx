import React, { useContext } from "react";
import "./Movies.css";
import { MoviesContext } from "./MoviesContext";

function SearchBar({ onSearch }) {
  const { query, setQuery } = useContext(MoviesContext);

  return (
    <div className="search-bar">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Enter movie title..."
      />
      <button onClick={onSearch}>Search</button>
    </div>
  );
}

export default SearchBar;
