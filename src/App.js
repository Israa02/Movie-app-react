import React, { useState } from "react";
import AddMovie from './AddMovie';
import './App.css';
import MovieList from './MovieList';
import moviesListe from './movies'
import FiltreMovie from "./FiltreMovie";

function App() {
  const [movies, setMovies] = useState(moviesListe);
   
  const addMovie = (newMovie) => {
    setMovies([...movies, newMovie]);
  };

  const filterMovies =({ title, rating }) => {
      const result = movies.filter((m) => {
        const matchTitle = title === "" || m.title.toLowerCase().includes(title.toLowerCase());
        const matchRating = rating === 0 || m.rating >= rating;
        
        return matchTitle && matchRating; });
        
    setMovies(result);
  }

  return (
    <>
    <h1 className="app-title"> 🎥 My Movie App</h1>
    <MovieList movies={movies}/>
    <br />
    <div className="actions-container">
    <AddMovie addMovie={addMovie}/>
    <FiltreMovie filter={filterMovies} />
    </div>
    </>
  );
}

export default App;
