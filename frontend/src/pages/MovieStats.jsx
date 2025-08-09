import React, { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, Star, DollarSign, Calendar, Film } from 'lucide-react';
import { Loader } from '../components/Loader';
import { moviesAPI } from '../services/api';
import toast from 'react-hot-toast';

export const MovieStats = () => {
  const [stats, setStats] = useState([]);
  const [genreStats, setGenreStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedGenre, setSelectedGenre] = useState('all');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        
        const [statsResponse, genreResponse] = await Promise.all([
          moviesAPI.getMovieStats(),
          moviesAPI.getMoviesByGenre('all')
        ]);
        
        if (statsResponse.data.status === 'success') {
          setStats(statsResponse.data.stats);
        }
        
        if (genreResponse.data.status === 'success') {
          setGenreStats(genreResponse.data.movies);
        }
      } catch (error) {
        toast.error('Failed to fetch statistics');
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const fetchGenreStats = async (genre) => {
    try {
      const response = await moviesAPI.getMoviesByGenre(genre);
      
      if (response.data.status === 'success') {
        setGenreStats(response.data.movies);
      }
    } catch (error) {
      toast.error('Failed to fetch genre statistics');
    }
  };

  const handleGenreChange = (genre) => {
    setSelectedGenre(genre);
    fetchGenreStats(genre);
  };

  if (loading) {
    return <Loader text="Loading statistics..." />;
  }

  const totalMovies = stats.reduce((sum, stat) => sum + stat.movieCount, 0);
  const avgRating = stats.length > 0 
    ? (stats.reduce((sum, stat) => sum + stat.avgRating * stat.movieCount, 0) / totalMovies).toFixed(2)
    : 0;
  const avgPrice = stats.length > 0
    ? (stats.reduce((sum, stat) => sum + stat.avgPrice * stat.movieCount, 0) / totalMovies).toFixed(2)
    : 0;

  const availableGenres = ['all', ...new Set(genreStats.flatMap(stat => 
    stat.movies ? stat.movies : []
  ))];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold gradient-text">Movie Statistics</h1>
        <p className="text-dark-400 mt-1">Comprehensive analytics and insights about your movie collection</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-400 text-sm">Total Movies</p>
              <p className="text-2xl font-bold">{totalMovies}</p>
            </div>
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
              <Film className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-400 text-sm">Average Rating</p>
              <p className="text-2xl font-bold">{avgRating}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-600 rounded-lg flex items-center justify-center">
              <Star className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-400 text-sm">Average Price</p>
              <p className="text-2xl font-bold">${avgPrice}</p>
            </div>
            <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-400 text-sm">Years Covered</p>
              <p className="text-2xl font-bold">{stats.length}</p>
            </div>
            <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      <div className="card p-8">
        <div className="flex items-center space-x-2 mb-6">
          <BarChart3 className="w-6 h-6 text-primary-500" />
          <h2 className="text-xl font-semibold">Year-wise Movie Statistics</h2>
        </div>

        {stats.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-dark-400">No statistics available</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-dark-700">
                  <th className="text-left py-3 px-4 font-medium text-dark-300">Release Year</th>
                  <th className="text-left py-3 px-4 font-medium text-dark-300">Movies</th>
                  <th className="text-left py-3 px-4 font-medium text-dark-300">Avg Rating</th>
                  <th className="text-left py-3 px-4 font-medium text-dark-300">Avg Price</th>
                  <th className="text-left py-3 px-4 font-medium text-dark-300">Price Range</th>
                </tr>
              </thead>
              <tbody>
                {stats.map((stat, index) => (
                  <tr key={index} className="border-b border-dark-800 hover:bg-dark-700 transition-colors">
                    <td className="py-3 px-4 font-medium">{stat.releaseYear || stat._id}</td>
                    <td className="py-3 px-4">{stat.movieCount}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span>{stat.avgRating}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-green-400">${stat.avgPrice}</td>
                    <td className="py-3 px-4 text-dark-400">
                      ${stat.minPrice} - ${stat.maxPrice}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="card p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-6 h-6 text-primary-500" />
            <h2 className="text-xl font-semibold">Genre Statistics</h2>
          </div>
          
          <select
            value={selectedGenre}
            onChange={(e) => handleGenreChange(e.target.value)}
            className="input-field"
          >
            {availableGenres.map((genre) => (
              <option key={genre} value={genre}>
                {genre === 'all' ? 'All Genres' : genre}
              </option>
            ))}
          </select>
        </div>

        {genreStats.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-dark-400">No genre statistics available</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {genreStats.map((genreStat, index) => (
              <div key={index} className="bg-dark-700 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold">{genreStat.genre || genreStat._id}</h3>
                  <span className="text-primary-400 font-medium">{genreStat.movieCount} movies</span>
                </div>
                
                {genreStat.movies && genreStat.movies.length > 0 && (
                  <div className="text-sm text-dark-400">
                    <p className="line-clamp-2">
                      {genreStat.movies.slice(0, 3).join(', ')}
                      {genreStat.movies.length > 3 && ` +${genreStat.movies.length - 3} more`}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-lg font-semibold mb-4">Top Performing Year</h3>
          {stats.length > 0 && (
            <div className="space-y-2">
              <p className="text-2xl font-bold text-primary-400">
                {stats.reduce((max, stat) => stat.movieCount > max.movieCount ? stat : max, stats[0]).releaseYear || 
                 stats.reduce((max, stat) => stat.movieCount > max.movieCount ? stat : max, stats[0])._id}
              </p>
              <p className="text-dark-400">
                {stats.reduce((max, stat) => stat.movieCount > max.movieCount ? stat : max, stats[0]).movieCount} movies released
              </p>
            </div>
          )}
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold mb-4">Highest Rated Year</h3>
          {stats.length > 0 && (
            <div className="space-y-2">
              <p className="text-2xl font-bold text-primary-400">
                {stats.reduce((max, stat) => stat.avgRating > max.avgRating ? stat : max, stats[0]).releaseYear ||
                 stats.reduce((max, stat) => stat.avgRating > max.avgRating ? stat : max, stats[0])._id}
              </p>
              <p className="text-dark-400">
                Average rating: {stats.reduce((max, stat) => stat.avgRating > max.avgRating ? stat : max, stats[0]).avgRating}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
