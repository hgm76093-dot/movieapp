import React from 'react'
import MovieCard from './MovieCard'

const MovieList = ({movies, filterTitle, filterRate}) => {
    
  return (
    <div className="container d-flex flex-wrap justify-content-center gap-5 mt-5">
      {filterRate > 0
        ? movies
            .filter((movie) => movie.rate === Number(filterRate))
            .map((movie) => <MovieCard movie={movie} key={movie.id} />)
        : filterTitle
        ? movies
            .filter(
              (movie) => movie.title.toLowerCase().includes(filterTitle.toLowerCase().trim())
            )
            .map((movie) => <MovieCard movie={movie} key={movie.id} />)
        : movies.map((movie) => <MovieCard movie={movie} key={movie.id} />)}
    </div>
  );
}

export default MovieList