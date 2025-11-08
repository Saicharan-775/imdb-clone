import React from 'react';
import MovieCard from './components/MovieCard';

function App() {
  // Sample static data for movies
  const movies = [
    {
      id: 1,
      title: 'Inception',
      releaseYear: 2010,
      rating: 8.8,
      poster: 'https://via.placeholder.com/300x450?text=Inception'
    },
    {
      id: 2,
      title: 'The Dark Knight',
      releaseYear: 2008,
      rating: 9.0,
      poster: 'https://via.placeholder.com/300x450?text=The+Dark+Knight'
    },
    {
      id: 3,
      title: 'Interstellar',
      releaseYear: 2014,
      rating: 8.6,
      poster: 'https://via.placeholder.com/300x450?text=Interstellar'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">Movie Collection</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {movies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
