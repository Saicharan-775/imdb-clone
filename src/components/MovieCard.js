import React from 'react';

const MovieCard = ({ movie }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <img
        src={movie.poster}
        alt={`${movie.title} poster`}
        className="w-full h-64 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">{movie.title}</h3>
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">{movie.releaseYear}</span>
          <div className="flex items-center">
            <span className="text-yellow-500 mr-1">★</span>
            <span className="text-sm font-medium text-gray-700">{movie.rating}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
