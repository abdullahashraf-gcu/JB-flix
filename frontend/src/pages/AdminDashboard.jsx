import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  Film, 
  Plus, 
  BarChart3, 
  TrendingUp, 
  Star,
  DollarSign,
  Calendar
} from 'lucide-react';
import { Loader } from '../components/Loader';
import { MovieCard } from '../components/MovieCard';
import { moviesAPI, usersAPI } from '../services/api';
import toast from 'react-hot-toast';

export const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalMovies: 0,
    totalUsers: 0,
    avgRating: 0,
    totalRevenue: 0
  });
  const [recentMovies, setRecentMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        
        const [moviesResponse, usersResponse, statsResponse] = await Promise.all([
          moviesAPI.getAllMovies('?sort=-createdAt&limit=6'),
          usersAPI.getAllUsers(),
          moviesAPI.getMovieStats()
        ]);
        
        if (moviesResponse.data.status === 'success') {
          setRecentMovies(moviesResponse.data.movies);
        }
        
        let totalMovies = 0;
        let totalUsers = 0;
        let avgRating = 0;
        let totalRevenue = 0;
        
        if (moviesResponse.data.status === 'success') {
          const allMoviesResponse = await moviesAPI.getAllMovies('?limit=1000');
          const allMovies = allMoviesResponse.data.movies;
          
          totalMovies = allMovies.length;
          totalRevenue = allMovies.reduce((sum, movie) => sum + (movie.price || 0), 0);
          
          const moviesWithRatings = allMovies.filter(movie => movie.ratings);
          if (moviesWithRatings.length > 0) {
            avgRating = (moviesWithRatings.reduce((sum, movie) => sum + movie.ratings, 0) / moviesWithRatings.length).toFixed(1);
          }
        }
        
        if (usersResponse.data.status === 'success') {
          totalUsers = usersResponse.data.users.length;
        }
        
        setStats({
          totalMovies,
          totalUsers,
          avgRating,
          totalRevenue: totalRevenue.toFixed(2)
        });
        
      } catch (error) {
        toast.error('Failed to fetch dashboard data');
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return <Loader text="Loading dashboard..." />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold gradient-text">Admin Dashboard</h1>
          <p className="text-dark-400 mt-1">Manage your JB-Flix platform</p>
        </div>
        
        <Link to="/admin/create-movie" className="btn-primary inline-flex items-center">
          <Plus className="w-4 h-4 mr-2" />
          Add New Movie
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-400 text-sm">Total Movies</p>
              <p className="text-2xl font-bold">{stats.totalMovies}</p>
              <p className="text-primary-400 text-sm mt-1">
                <TrendingUp className="w-4 h-4 inline mr-1" />
                Active collection
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
              <Film className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-400 text-sm">Total Users</p>
              <p className="text-2xl font-bold">{stats.totalUsers}</p>
              <p className="text-green-400 text-sm mt-1">
                <Users className="w-4 h-4 inline mr-1" />
                Registered users
              </p>
            </div>
            <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-400 text-sm">Average Rating</p>
              <p className="text-2xl font-bold">{stats.avgRating}</p>
              <p className="text-yellow-400 text-sm mt-1">
                <Star className="w-4 h-4 inline mr-1" />
                Platform quality
              </p>
            </div>
            <div className="w-12 h-12 bg-yellow-600 rounded-lg flex items-center justify-center">
              <Star className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-400 text-sm">Total Value</p>
              <p className="text-2xl font-bold">${stats.totalRevenue}</p>
              <p className="text-primary-400 text-sm mt-1">
                <DollarSign className="w-4 h-4 inline mr-1" />
                Collection worth
              </p>
            </div>
            <div className="w-12 h-12 bg-primary-600 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link 
            to="/admin/create-movie"
            className="flex items-center space-x-3 p-4 bg-dark-700 rounded-lg hover:bg-dark-600 transition-colors"
          >
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <Plus className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-medium">Add Movie</p>
              <p className="text-sm text-dark-400">Add a new movie to the collection</p>
            </div>
          </Link>

          <Link 
            to="/stats"
            className="flex items-center space-x-3 p-4 bg-dark-700 rounded-lg hover:bg-dark-600 transition-colors"
          >
            <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-medium">View Statistics</p>
              <p className="text-sm text-dark-400">Detailed analytics and insights</p>
            </div>
          </Link>

          <Link 
            to="/movies"
            className="flex items-center space-x-3 p-4 bg-dark-700 rounded-lg hover:bg-dark-600 transition-colors"
          >
            <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
              <Film className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-medium">Manage Movies</p>
              <p className="text-sm text-dark-400">Edit or delete existing movies</p>
            </div>
          </Link>
        </div>
      </div>

      <div className="card p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Recently Added Movies</h2>
          <Link to="/movies" className="text-primary-400 hover:text-primary-300 text-sm">
            View all movies →
          </Link>
        </div>

        {recentMovies.length === 0 ? (
          <div className="text-center py-8">
            <Film className="w-12 h-12 text-dark-600 mx-auto mb-4" />
            <p className="text-dark-400">No movies added yet</p>
            <Link to="/admin/create-movie" className="btn-primary mt-4 inline-flex items-center">
              <Plus className="w-4 h-4 mr-2" />
              Add Your First Movie
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentMovies.map((movie) => (
              <MovieCard
                key={movie._id}
                movie={movie}
                showActions={true}
              />
            ))}
          </div>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-lg font-semibold mb-4">Platform Status</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-dark-400">System Status</span>
              <span className="text-green-400">Online</span>
            </div>
            <div className="flex justify-between">
              <span className="text-dark-400">Database</span>
              <span className="text-green-400">Connected</span>
            </div>
            <div className="flex justify-between">
              <span className="text-dark-400">Last Backup</span>
              <span className="text-dark-300">2 hours ago</span>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-sm text-dark-300">New user registered</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              <span className="text-sm text-dark-300">Movie collection updated</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
              <span className="text-sm text-dark-300">System maintenance completed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
