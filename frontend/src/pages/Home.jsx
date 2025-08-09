import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Film, Play, Star, Users, Shield } from 'lucide-react';

export const Home = () => {
  const { isAuthenticated } = useAuth();

  const features = [
    {
      icon: Film,
      title: 'Vast Movie Library',
      description: 'Access thousands of movies across all genres'
    },
    {
      icon: Star,
      title: 'High Quality',
      description: 'Stream in HD and 4K quality with crystal clear audio'
    },
    {
      icon: Users,
      title: 'User Profiles',
      description: 'Create personalized profiles and track your favorites'
    },
    {
      icon: Shield,
      title: 'Secure & Safe',
      description: 'Your data is protected with enterprise-grade security'
    }
  ];

  return (
    <div className="min-h-[calc(100vh-5rem)]">
      <div className="relative bg-gradient-to-r from-dark-900 via-dark-800 to-dark-900 bg-hero-pattern">
        <div className="container mx-auto px-4 py-24">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-8">
              <Film className="w-20 h-20 text-primary-500" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Welcome to <span className="gradient-text">JB-Flix</span>
            </h1>
            <p className="text-xl md:text-2xl text-dark-300 mb-8 leading-relaxed">
              Your ultimate destination for premium movie streaming. 
              Discover, watch, and enjoy thousands of movies in stunning quality.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {isAuthenticated ? (
                <>
                  <Link to="/movies" className="btn-primary px-8 py-4 text-lg inline-flex items-center">
                    <Play className="w-5 h-5 mr-2" />
                    Browse Movies
                  </Link>
                  <Link to="/stats" className="btn-secondary px-8 py-4 text-lg">
                    View Statistics
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/signup" className="btn-primary px-8 py-4 text-lg inline-flex items-center">
                    <Play className="w-5 h-5 mr-2" />
                    Get Started Free
                  </Link>
                  <Link to="/login" className="btn-secondary px-8 py-4 text-lg">
                    Sign In
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="py-24 bg-dark-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose <span className="gradient-text">JB-Flix</span>?
            </h2>
            <p className="text-dark-300 text-lg max-w-2xl mx-auto">
              Experience the future of movie streaming with our cutting-edge platform
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card p-8 text-center hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-300">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-500 rounded-full mb-6">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-dark-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="py-24 bg-dark-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Trusted by Movie Lovers
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">10K+</div>
              <div className="text-dark-400">Movies Available</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">50K+</div>
              <div className="text-dark-400">Happy Users</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">99.9%</div>
              <div className="text-dark-400">Uptime</div>
            </div>
          </div>
        </div>
      </div>

      {!isAuthenticated && (
        <div className="py-24 bg-gradient-to-r from-primary-600 to-primary-700">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Ready to Start Watching?
            </h2>
            <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of movie enthusiasts and start your cinematic journey today
            </p>
            <Link 
              to="/signup" 
              className="bg-white text-primary-600 hover:bg-primary-50 font-semibold px-8 py-4 rounded-lg transition-colors duration-200 inline-flex items-center"
            >
              <Play className="w-5 h-5 mr-2" />
              Start Your Free Account
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};
