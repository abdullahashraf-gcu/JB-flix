import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm, useFieldArray } from 'react-hook-form';
import { ArrowLeft, Plus, Minus } from 'lucide-react';
import { moviesAPI } from '../services/api';
import { Loader } from '../components/Loader';
import toast from 'react-hot-toast';

export const EditMovie = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting }
  } = useForm();

  const { fields: genreFields, append: appendGenre, remove: removeGenre } = useFieldArray({
    control,
    name: 'genres'
  });

  const { fields: directorFields, append: appendDirector, remove: removeDirector } = useFieldArray({
    control,
    name: 'directors'
  });

  const { fields: actorFields, append: appendActor, remove: removeActor } = useFieldArray({
    control,
    name: 'actors'
  });

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        setLoading(true);
        const response = await moviesAPI.getMovie(id);
        
        if (response.data.status === 'success') {
          const movie = response.data.movie;
          
          const formData = {
            ...movie,
            genres: movie.genres || [''],
            directors: movie.directors || [''],
            actors: movie.actors || [''],
            releaseDate: movie.releaseDate ? new Date(movie.releaseDate).toISOString().split('T')[0] : ''
          };
          
          reset(formData);
        }
      } catch (error) {
        toast.error('Failed to fetch movie details');
        navigate('/movies');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchMovie();
    }
  }, [id, reset, navigate]);

  const onSubmit = async (data) => {
    try {
      const movieData = {
        ...data,
        genres: data.genres.filter(genre => genre.trim() !== ''),
        directors: data.directors.filter(director => director.trim() !== ''),
        actors: data.actors.filter(actor => actor.trim() !== ''),
        duration: Number(data.duration),
        releaseYear: Number(data.releaseYear),
        price: Number(data.price),
        ratings: data.ratings ? Number(data.ratings) : undefined,
        totalRatings: data.totalRatings ? Number(data.totalRatings) : undefined,
        releaseDate: data.releaseDate || undefined
      };

      const response = await moviesAPI.updateMovie(id, movieData);
      
      if (response.data.status === 'success') {
        toast.success('Movie updated successfully!');
        navigate(`/movies/${id}`);
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update movie';
      toast.error(message);
    }
  };

  if (loading) {
    return <Loader text="Loading movie details..." />;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <button
          onClick={() => navigate(`/movies/${id}`)}
          className="inline-flex items-center text-dark-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Movie
        </button>
        <h1 className="text-3xl font-bold gradient-text">Edit Movie</h1>
      </div>

      <div className="card p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-dark-300 mb-2">
                Movie Name *
              </label>
              <input
                {...register('name', {
                  required: 'Movie name is required',
                  minLength: {
                    value: 4,
                    message: 'Movie name must be at least 4 characters'
                  }
                })}
                type="text"
                className="input-field w-full"
                placeholder="Enter movie name"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-primary-500">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-300 mb-2">
                Cover Image URL *
              </label>
              <input
                {...register('coverImage', {
                  required: 'Cover image URL is required'
                })}
                type="url"
                className="input-field w-full"
                placeholder="https://example.com/movie-poster.jpg"
              />
              {errors.coverImage && (
                <p className="mt-1 text-sm text-primary-500">{errors.coverImage.message}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-dark-300 mb-2">
              Description
            </label>
            <textarea
              {...register('description')}
              rows={4}
              className="input-field w-full resize-none"
              placeholder="Enter movie description..."
            />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-dark-300 mb-2">
                Duration (minutes) *
              </label>
              <input
                {...register('duration', {
                  required: 'Duration is required',
                  min: { value: 1, message: 'Duration must be positive' }
                })}
                type="number"
                className="input-field w-full"
                placeholder="120"
              />
              {errors.duration && (
                <p className="mt-1 text-sm text-primary-500">{errors.duration.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-300 mb-2">
                Release Year *
              </label>
              <input
                {...register('releaseYear', {
                  required: 'Release year is required',
                  min: { value: 1900, message: 'Invalid year' },
                  max: { value: new Date().getFullYear() + 5, message: 'Invalid year' }
                })}
                type="number"
                className="input-field w-full"
                placeholder="2024"
              />
              {errors.releaseYear && (
                <p className="mt-1 text-sm text-primary-500">{errors.releaseYear.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-300 mb-2">
                Price ($) *
              </label>
              <input
                {...register('price', {
                  required: 'Price is required',
                  min: { value: 0, message: 'Price must be positive' }
                })}
                type="number"
                step="0.01"
                className="input-field w-full"
                placeholder="9.99"
              />
              {errors.price && (
                <p className="mt-1 text-sm text-primary-500">{errors.price.message}</p>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-dark-300 mb-2">
                Release Date
              </label>
              <input
                {...register('releaseDate')}
                type="date"
                className="input-field w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-300 mb-2">
                Rating (1-10)
              </label>
              <input
                {...register('ratings', {
                  min: { value: 1, message: 'Rating must be between 1-10' },
                  max: { value: 10, message: 'Rating must be between 1-10' }
                })}
                type="number"
                step="0.1"
                className="input-field w-full"
                placeholder="7.5"
              />
              {errors.ratings && (
                <p className="mt-1 text-sm text-primary-500">{errors.ratings.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-300 mb-2">
                Total Ratings Count
              </label>
              <input
                {...register('totalRatings', {
                  min: { value: 0, message: 'Must be positive' }
                })}
                type="number"
                className="input-field w-full"
                placeholder="150"
              />
              {errors.totalRatings && (
                <p className="mt-1 text-sm text-primary-500">{errors.totalRatings.message}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-dark-300 mb-2">
              Genres *
            </label>
            <div className="space-y-2">
              {genreFields.map((field, index) => (
                <div key={field.id} className="flex space-x-2">
                  <input
                    {...register(`genres.${index}`, {
                      required: index === 0 ? 'At least one genre is required' : false
                    })}
                    type="text"
                    className="input-field flex-1"
                    placeholder="e.g., Action, Drama, Comedy"
                  />
                  <button
                    type="button"
                    onClick={() => removeGenre(index)}
                    disabled={genreFields.length === 1}
                    className="btn-secondary px-3 disabled:opacity-50"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => appendGenre('')}
                className="btn-secondary inline-flex items-center"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Genre
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-dark-300 mb-2">
              Directors *
            </label>
            <div className="space-y-2">
              {directorFields.map((field, index) => (
                <div key={field.id} className="flex space-x-2">
                  <input
                    {...register(`directors.${index}`, {
                      required: index === 0 ? 'At least one director is required' : false
                    })}
                    type="text"
                    className="input-field flex-1"
                    placeholder="Director name"
                  />
                  <button
                    type="button"
                    onClick={() => removeDirector(index)}
                    disabled={directorFields.length === 1}
                    className="btn-secondary px-3 disabled:opacity-50"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => appendDirector('')}
                className="btn-secondary inline-flex items-center"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Director
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-dark-300 mb-2">
              Actors *
            </label>
            <div className="space-y-2">
              {actorFields.map((field, index) => (
                <div key={field.id} className="flex space-x-2">
                  <input
                    {...register(`actors.${index}`, {
                      required: index === 0 ? 'At least one actor is required' : false
                    })}
                    type="text"
                    className="input-field flex-1"
                    placeholder="Actor name"
                  />
                  <button
                    type="button"
                    onClick={() => removeActor(index)}
                    disabled={actorFields.length === 1}
                    className="btn-secondary px-3 disabled:opacity-50"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => appendActor('')}
                className="btn-secondary inline-flex items-center"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Actor
              </button>
            </div>
          </div>

          <div className="flex space-x-4 pt-6 border-t border-dark-700">
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary flex items-center justify-center"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                'Update Movie'
              )}
            </button>
            <button
              type="button"
              onClick={() => navigate(`/movies/${id}`)}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
