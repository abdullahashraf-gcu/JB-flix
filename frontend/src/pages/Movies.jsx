import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Grid, List, SortAsc, SortDesc, Plus } from 'lucide-react';
import { MovieCard } from '../components/MovieCard';
import { Loader } from '../components/Loader';
import { moviesAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

export const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('-createdAt');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(12);
  const [viewMode, setViewMode] = useState('grid');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [genres, setGenres] = useState([]);
  
  const { user , isAuthenticated} = useAuth();
  const navigate = useNavigate();
  const isAdmin = user?.role === 'admin';

  const fetchMovies = async () => {
    try {
      setLoading(true);

      
      const queryParams = new URLSearchParams();
      if (searchQuery) queryParams.append('name', searchQuery);
      if (sortBy) queryParams.append('sort', sortBy);
      if (page) queryParams.append('page', page);
      if (limit) queryParams.append('limit', limit);
      if (selectedGenre) queryParams.append('genres', selectedGenre);

      const queryString = queryParams.toString();
      const response = await moviesAPI.getAllMovies(queryString ? `?${queryString}` : '');
      console.log(queryString)
      if (response.data.status === 'success') {
        setMovies(response.data.movies);
        
        // Extract unique genres
        const allGenres = response.data.movies.flatMap(movie => movie.genres || []);
        const uniqueGenres = [...new Set(allGenres)];
        setGenres(uniqueGenres);
      }
    } catch (error) {
      toast.error('Failed to fetch movies');
      console.error('Error fetching movies:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
    console.log( user , isAuthenticated)
  }, [searchQuery, sortBy, page, limit, selectedGenre]);

  const handleDeleteMovie = async (movie) => {
    if (window.confirm(`Are you sure you want to delete "${movie.name}"?`)) {
      try {
        await moviesAPI.deleteMovie(movie._id);
        toast.success('Movie deleted successfully');
        fetchMovies(); // Refresh the list
      } catch (error) {
        toast.error('Failed to delete movie');
      }
    }
  };

  const handleEditMovie = (movie) => {
    navigate(`/admin/edit-movie/${movie._id}`);
  };

  const sortOptions = [
    { value: '-createdAt', label: 'Newest First' },
    { value: 'createdAt', label: 'Oldest First' },
    { value: '-ratings', label: 'Highest Rated' },
    { value: 'ratings', label: 'Lowest Rated' },
    { value: 'name', label: 'Name A-Z' },
    { value: '-name', label: 'Name Z-A' },
    { value: '-releaseYear', label: 'Release Year (New)' },
    { value: 'releaseYear', label: 'Release Year (Old)' },
    { value: 'price', label: 'Price (Low to High)' },
    { value: '-price', label: 'Price (High to Low)' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold gradient-text">Movie Collection</h1>
          <p className="text-dark-400 mt-1">Discover and enjoy your favorite movies</p>
        </div>
        
        {isAdmin && (
          <button
            onClick={() => navigate('/admin/create-movie')}
            className="btn-primary inline-flex items-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Movie
          </button>
        )}
      </div>

      <div className="card p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dark-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search movies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-10 w-full"
            />
          </div>

          <select
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
            className="input-field"
          >
            <option value="">All Genres</option>
            {genres.map((genre) => (
              <option key={genre} value={genre}>{genre}</option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="input-field"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <div className="flex space-x-2">
            <select
              value={limit}
              onChange={(e) => setLimit(Number(e.target.value))}
              className="input-field flex-1"
            >
              <option value={8}>8 per page</option>
              <option value={12}>12 per page</option>
              <option value={24}>24 per page</option>
              <option value={50}>50 per page</option>
            </select>
            
            <div className="flex border border-dark-600 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 ${viewMode === 'grid' ? 'bg-primary-600 text-white' : 'bg-dark-700 text-dark-300 hover:text-white'}`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 ${viewMode === 'list' ? 'bg-primary-600 text-white' : 'bg-dark-700 text-dark-300 hover:text-white'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {loading ? (
        <Loader text="Loading movies..." />
      ) : movies.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🎬</div>
          <h3 className="text-xl font-semibold mb-2">No movies found</h3>
          <p className="text-dark-400">Try adjusting your search or filter criteria</p>
        </div>
      ) : (
        <>
          <div className={`grid ${
            viewMode === 'grid' 
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
              : 'grid-cols-1'
          } gap-6`}>
            {movies.map((movie) => (
              <MovieCard
                key={movie._id}
                movie={movie}
                onEdit={handleEditMovie}
                onDelete={handleDeleteMovie}
                showActions={isAdmin}
              />
            ))}
          </div>

          <div className="flex justify-center items-center space-x-4 mt-8">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            
            <span className="text-dark-400">
              Page {page}
            </span>
            
            <button
              onClick={() => setPage(p => p + 1)}
              disabled={movies.length < limit}
              className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};
