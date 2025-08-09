import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  Film, 
  User, 
  LogOut, 
  Settings, 
  BarChart3, 
  PlusCircle,
  Menu,
  X
} from 'lucide-react';

export const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  const NavLink = ({ to, children, onClick }) => (
    <Link 
      to={to}
      onClick={onClick}
      className={`px-3 py-2 rounded-lg transition-colors duration-200 ${
        isActive(to) 
          ? 'bg-primary-600 text-white' 
          : 'text-dark-300 hover:text-white hover:bg-dark-700'
      }`}
    >
      {children}
    </Link>
  );

  return (
    <nav className="bg-dark-800 border-b border-dark-700 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Film className="w-8 h-8 text-primary-500" />
            <span className="text-xl font-bold gradient-text">JB-Flix</span>
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            {isAuthenticated ? (
              <>
                <NavLink to="/movies">Movies</NavLink>
                <NavLink to="/stats">Stats</NavLink>
                {user?.role === 'admin' && (
                  <>
                    <NavLink to="/admin">Dashboard</NavLink>
                    <NavLink to="/admin/create-movie">
                      <div className="flex items-center space-x-1">
                        <PlusCircle className="w-4 h-4" />
                        <span>Add Movie</span>
                      </div>
                    </NavLink>
                  </>
                )}
                
                <div className="relative group">
                  <button className="flex items-center space-x-2 px-3 py-2 rounded-lg text-dark-300 hover:text-white hover:bg-dark-700 transition-colors">
                    <User className="w-4 h-4" />
                    <span>{user?.name || 'User'}</span>
                  </button>
                  
                  <div className="absolute right-0 mt-2 w-48 bg-dark-800 rounded-lg border border-dark-700 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <Link 
                      to="/profile"
                      className="flex items-center space-x-2 px-4 py-2 text-dark-300 hover:text-white hover:bg-dark-700 first:rounded-t-lg"
                    >
                      <Settings className="w-4 h-4" />
                      <span>Profile</span>
                    </Link>
                    <button 
                      onClick={handleLogout}
                      className="flex items-center space-x-2 px-4 py-2 text-dark-300 hover:text-white hover:bg-dark-700 w-full text-left last:rounded-b-lg"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-1">
                <NavLink to="/login">Login</NavLink>
                <NavLink to="/signup">Sign Up</NavLink>
              </div>
            )}
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg text-dark-300 hover:text-white hover:bg-dark-700"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-dark-700">
            <div className="flex flex-col space-y-2">
              {isAuthenticated ? (
                <>
                  <NavLink to="/movies" onClick={() => setIsMenuOpen(false)}>Movies</NavLink>
                  <NavLink to="/stats" onClick={() => setIsMenuOpen(false)}>Stats</NavLink>
                  {user?.role === 'admin' && (
                    <>
                      <NavLink to="/admin" onClick={() => setIsMenuOpen(false)}>Dashboard</NavLink>
                      <NavLink to="/admin/create-movie" onClick={() => setIsMenuOpen(false)}>Add Movie</NavLink>
                    </>
                  )}
                  <NavLink to="/profile" onClick={() => setIsMenuOpen(false)}>Profile</NavLink>
                  <button 
                    onClick={handleLogout}
                    className="flex items-center space-x-2 px-3 py-2 text-dark-300 hover:text-white hover:bg-dark-700 rounded-lg text-left"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <>
                  <NavLink to="/login" onClick={() => setIsMenuOpen(false)}>Login</NavLink>
                  <NavLink to="/signup" onClick={() => setIsMenuOpen(false)}>Sign Up</NavLink>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
