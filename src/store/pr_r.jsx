import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css'; // Optional: Add styles below

const API_KEY = 'your_api_key_here'; // Replace with your TMDb API key
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500'; // For movie posters

function App() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);

  // Fetch popular movies on load
  useEffect(() => {
    fetchMovies(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
  }, []);

  // Function to fetch movies
  const fetchMovies = async (url) => {
    setLoading(true);
    try {
      const response = await axios.get(url);
      setMovies(response.data.results);
    } catch (error) {
      console.error('Error fetching movies:', error);
    }
    setLoading(false);
  };

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm) {
      fetchMovies(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${searchTerm}`);
    } else {
      fetchMovies(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
    }
  };

  return (
    <div className="App">
      <h1>Movie Database App</h1>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search for a movie..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="movies">
          {movies.map((movie) => (
            <div key={movie.id} className="movie">
              <img
                src={movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Image'}
                alt={movie.title}
              />
              <h3>{movie.title}</h3>
              <p>{movie.overview.substring(0, 100)}...</p>
              <p>Rating: {movie.vote_average}/10</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;