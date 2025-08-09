import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

export const NotFound = () => {
  return (
    <div className="min-h-[calc(100vh-10rem)] flex items-center justify-center">
      <div className="text-center space-y-6">
        <div className="relative">
          <h1 className="text-9xl font-bold text-dark-800 select-none">404</h1>
          <div className="absolute inset-0 text-9xl font-bold gradient-text opacity-20 animate-pulse">
            404
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-bold">Page Not Found</h2>
          <p className="text-dark-400 text-lg max-w-md mx-auto">
            Sorry, the page you're looking for doesn't exist. It might have been moved, deleted, or you entered the wrong URL.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => window.history.back()}
            className="btn-secondary inline-flex items-center"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </button>
          <Link to="/" className="btn-primary inline-flex items-center">
            <Home className="w-4 h-4 mr-2" />
            Go Home
          </Link>
        </div>

        <div className="pt-8 border-t border-dark-700">
          <p className="text-dark-400 mb-4">You might be looking for:</p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Link to="/movies" className="text-primary-400 hover:text-primary-300 transition-colors">
              Browse Movies
            </Link>
            <span className="text-dark-600">•</span>
            <Link to="/stats" className="text-primary-400 hover:text-primary-300 transition-colors">
              View Statistics
            </Link>
            <span className="text-dark-600">•</span>
            <Link to="/profile" className="text-primary-400 hover:text-primary-300 transition-colors">
              My Profile
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
