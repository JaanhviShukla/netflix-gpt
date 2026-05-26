import React from "react";
import MovieCard from "./MovieCard";
const MovieList = ({ title, movies }) => {
  console.log(movies);
  return (
    <div>
      <div>
        <h1>{title}</h1>
        <div>
          <MovieCard poster_path={movies[0]?.poster_path}/>
        </div>
      </div>
    </div>
  );
};

export default MovieList;
