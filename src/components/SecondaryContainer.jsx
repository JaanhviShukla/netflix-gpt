import React from "react";
import MovieList from "./MovieList";
import { useSelector } from "react-redux";

const SecondaryContainer = () => {
  const movies = useSelector((store) => store?.movies);
  

  if (!movies.nowPlayingMovies) return;

  return (
    <div className=" bg-black">
      <div className="-mt-32 pl-12 relative z-20">
        <MovieList title={"Now Playing"} movies={movies?.nowPlayingMovies} />
        <MovieList title={"Upcoming Movies"} movies={movies?.upcomingMovies} />
        {/* <MovieList title={"Trending"} movies={movies.trendingMovies} /> */}
        <MovieList title={"Popular"} movies={movies?.popularMovies} />
        
        {/* <MovieList title={"Romantic"} movies={movies?.romanticMovies} /> */}
      </div>
    </div>
  ); 
};

export default SecondaryContainer;
