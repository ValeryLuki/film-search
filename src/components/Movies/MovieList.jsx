import React, { useContext } from "react";
import "./Movies.css";
import { MoviesContext } from "./MoviesContext";

function MovieList() {
  const { movies } = useContext(MoviesContext);

  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <div className="movie-card" key={movie.imdbID}>
          <img
            src={movie.Poster !== "N/A" ? movie.Poster : "/no-poster.png"}
            alt={movie.Title}
          />
          <h3>{movie.Title}</h3>
          <p>{movie.Year}</p>
        </div>
      ))}
    </div>
  );
}

export default MovieList;
