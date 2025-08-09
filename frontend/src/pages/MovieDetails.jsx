import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Star, 
  Clock, 
  Calendar, 
  Users, 
  Play, 
  Edit,
  Trash2 
} from 'lucide-react';
import { Loader } from '../components/Loader';
import { moviesAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

export const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        setLoading(true);
        const response = await moviesAPI.getMovie(id);
        
        if (response.data.status === 'success') {
          setMovie(response.data.movie);
        }
      } catch (error) {
        toast.error('Failed to fetch movie details');
        console.error('Error fetching movie:', error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchMovie();
    }
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to delete "${movie.name}"?`)) {
      try {
        await moviesAPI.deleteMovie(movie._id);
        toast.success('Movie deleted successfully');
        navigate('/movies');
      } catch (error) {
        toast.error('Failed to delete movie');
      }
    }
  };

  if (loading) {
    return <Loader text="Loading movie details..." />;
  }

  if (!movie) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">😞</div>
        <h3 className="text-xl font-semibold mb-2">Movie not found</h3>
        <p className="text-dark-400 mb-4">The movie you're looking for doesn't exist.</p>
        <button onClick={() => navigate('/movies')} className="btn-primary">
          Back to Movies
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate('/movies')}
        className="inline-flex items-center text-dark-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Movies
      </button>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="card overflow-hidden">
            <img 
              src={movie.coverImage || 'https://via.placeholder.com/400x600/1e293b/ef4444?text=No+Image'} 
              alt={movie.name}
              className="w-full h-[600px] object-cover"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/400x600/1e293b/ef4444?text=No+Image';
              }}
            />
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="card p-8">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2">{movie.name}</h1>
                <div className="flex items-center space-x-4 text-dark-400">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{movie.releaseYear}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{movie.durationInHours || (movie.duration / 60).toFixed(1)} hours</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span>{movie.ratings?.toFixed(1) || 'N/A'}</span>
                    {movie.totalRatings && (
                      <span>({movie.totalRatings} reviews)</span>
                    )}
                  </div>
                </div>
              </div>

              {isAdmin && (
                <div className="flex space-x-2">
                  <button
                    onClick={() => navigate(`/admin/edit-movie/${movie._id}`)}
                    className="btn-secondary inline-flex items-center"
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    Edit
                  </button>
                  <button
                    onClick={handleDelete}
                    className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors inline-flex items-center"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete
                  </button>
                </div>
              )}
            </div>

            {movie.genres && movie.genres.length > 0 && (
              <div className="mb-6">
                <h3 className="text-sm font-medium text-dark-300 mb-2">Genres</h3>
                <div className="flex flex-wrap gap-2">
                  {movie.genres.map((genre, index) => (
                    <span 
                      key={index} 
                      className="px-3 py-1 bg-primary-600 text-white text-sm rounded-full"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {movie.description && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3">Description</h3>
                <p className="text-dark-300 leading-relaxed">{movie.description}</p>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {movie.directors && movie.directors.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-3 flex items-center">
                    <Users className="w-5 h-5 mr-2" />
                    Directors
                  </h3>
                  <div className="space-y-1">
                    {movie.directors.map((director, index) => (
                      <p key={index} className="text-dark-300">{director}</p>
                    ))}
                  </div>
                </div>
              )}

              {movie.actors && movie.actors.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-3">Cast</h3>
                  <div className="space-y-1">
                    {movie.actors.slice(0, 6).map((actor, index) => (
                      <p key={index} className="text-dark-300">{actor}</p>
                    ))}
                    {movie.actors.length > 6 && (
                      <p className="text-dark-400 text-sm">
                        +{movie.actors.length - 6} more actors
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-6 pt-6 border-t border-dark-700">
              <div>
                <h3 className="text-sm font-medium text-dark-300 mb-1">Release Date</h3>
                <p className="text-white">
                  {movie.releaseDate 
                    ? new Date(movie.releaseDate).toLocaleDateString()
                    : movie.releaseYear
                  }
                </p>
              </div>

              {movie.price && (
                <div>
                  <h3 className="text-sm font-medium text-dark-300 mb-1">Price</h3>
                  <p className="text-primary-400 font-semibold text-xl">${movie.price}</p>
                </div>
              )}

              {movie.createdBy && (
                <div>
                  <h3 className="text-sm font-medium text-dark-300 mb-1">Added By</h3>
                  <p className="text-white">{movie.createdBy}</p>
                </div>
              )}

              <div>
                <h3 className="text-sm font-medium text-dark-300 mb-1">Duration</h3>
                <p className="text-white">{movie.duration} minutes</p>
              </div>
            </div>

            <div className="flex space-x-4 mt-8">
              <button className="btn-primary flex-1 md:flex-none inline-flex items-center justify-center">
                <Play className="w-5 h-5 mr-2" />
                Watch Now
              </button>
              <button className="btn-secondary">
                Add to Watchlist
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
