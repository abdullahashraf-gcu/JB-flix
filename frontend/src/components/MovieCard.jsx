import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, Calendar, Edit, Trash2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export const MovieCard = ({ movie, onEdit, onDelete, showActions = false }) => {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  return (
    <div className="movie-card group">
      <div className="relative">
        <img 
          src={movie.coverImage || 'https://placehold.co/300x450?text=Movie+Poster'} 
          alt={movie.name}
          className="w-full h-64 object-cover"
          onError={(e) => {
            e.target.src = 'https://placehold.co/300x450?text=Movie+Poster';
          }}
        />
        
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex space-x-2">
            <Link 
              to={`/movies/${movie._id}`}
              className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              View Details
            </Link>
            {isAdmin && showActions && (
              <>
                <button 
                  onClick={() => onEdit?.(movie)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg transition-colors"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => onDelete?.(movie)}
                  className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        </div>

        <div className="absolute top-3 right-3 bg-dark-900 bg-opacity-90 px-2 py-1 rounded-lg flex items-center space-x-1">
          <Star className="w-4 h-4 text-yellow-400 fill-current" />
          <span className="text-sm font-medium">{movie.ratings?.toFixed(1) || 'N/A'}</span>
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-1">{movie.name}</h3>
        
        <div className="flex items-center justify-between text-sm text-dark-400 mb-3">
          <div className="flex items-center space-x-1">
            <Calendar className="w-4 h-4" />
            <span>{movie.releaseYear}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>{movie.durationInHours || (movie.duration / 60).toFixed(1)}h</span>
          </div>
        </div>

        {movie.genres && movie.genres.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {movie.genres.slice(0, 2).map((genre, index) => (
              <span 
                key={index} 
                className="px-2 py-1 bg-dark-700 text-xs rounded-full"
              >
                {genre}
              </span>
            ))}
            {movie.genres.length > 2 && (
              <span className="px-2 py-1 bg-dark-700 text-xs rounded-full">
                +{movie.genres.length - 2}
              </span>
            )}
          </div>
        )}

        {movie.description && (
          <p className="text-dark-400 text-sm line-clamp-2">{movie.description}</p>
        )}

        {movie.price && (
          <div className="mt-3 pt-3 border-t border-dark-700">
            <span className="text-primary-400 font-semibold">${movie.price}</span>
          </div>
        )}
      </div>
    </div>
  );
};
