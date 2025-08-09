import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { User, Lock, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { usersAPI } from '../services/api';
import toast from 'react-hot-toast';

export const Profile = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register: registerProfile,
    handleSubmit: handleProfileSubmit,
    formState: { errors: profileErrors, isSubmitting: profileSubmitting }
  } = useForm({
    defaultValues: {
      name: user?.name || '',
      email: user?.email || ''
    }
  });

  const {
    register: registerPassword,
    handleSubmit: handlePasswordSubmit,
    watch,
    reset: resetPasswordForm,
    formState: { errors: passwordErrors, isSubmitting: passwordSubmitting }
  } = useForm();

  const newPassword = watch('password');

  const onProfileSubmit = async (data) => {
    try {
      const response = await usersAPI.updateProfile(data);
      
      if (response.data.status === 'success') {
        toast.success('Profile updated successfully!');
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update profile';
      toast.error(message);
    }
  };

  const onPasswordSubmit = async (data) => {
    try {
      const response = await usersAPI.updatePassword({
        currentPassword: data.currentPassword,
        password: data.password,
        confirmPassword: data.confirmPassword
      });
      
      if (response.data.status === 'success') {
        toast.success('Password updated successfully!');
        resetPasswordForm();
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update password';
      toast.error(message);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold gradient-text">Profile Settings</h1>
        <p className="text-dark-400 mt-1">Manage your account settings and preferences</p>
      </div>

      <div className="border-b border-dark-700">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('profile')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'profile'
                ? 'border-primary-500 text-primary-400'
                : 'border-transparent text-dark-400 hover:text-white hover:border-dark-600'
            }`}
          >
            Profile Information
          </button>
          <button
            onClick={() => setActiveTab('password')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'password'
                ? 'border-primary-500 text-primary-400'
                : 'border-transparent text-dark-400 hover:text-white hover:border-dark-600'
            }`}
          >
            Change Password
          </button>
        </nav>
      </div>

      {activeTab === 'profile' && (
        <div className="card p-8">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">{user?.name}</h2>
              <p className="text-dark-400">{user?.email}</p>
              <p className="text-sm text-primary-400 capitalize">{user?.role} Account</p>
            </div>
          </div>

          <form onSubmit={handleProfileSubmit(onProfileSubmit)} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-dark-300 mb-2">
                  Full Name
                </label>
                <input
                  {...registerProfile('name', {
                    required: 'Name is required',
                    minLength: {
                      value: 2,
                      message: 'Name must be at least 2 characters'
                    }
                  })}
                  type="text"
                  className="input-field w-full"
                  placeholder="Enter your full name"
                />
                {profileErrors.name && (
                  <p className="mt-1 text-sm text-primary-500">{profileErrors.name.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-dark-300 mb-2">
                  Email Address
                </label>
                <input
                  {...registerProfile('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^\S+@\S+$/i,
                      message: 'Invalid email address'
                    }
                  })}
                  type="email"
                  className="input-field w-full"
                  placeholder="Enter your email"
                />
                {profileErrors.email && (
                  <p className="mt-1 text-sm text-primary-500">{profileErrors.email.message}</p>
                )}
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={profileSubmitting}
                className="btn-primary flex items-center justify-center"
              >
                {profileSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  'Update Profile'
                )}
              </button>
            </div>
          </form>
        </div>
      )}

      {activeTab === 'password' && (
        <div className="card p-8">
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-2">Change Password</h2>
            <p className="text-dark-400">Ensure your account is using a long, random password to stay secure.</p>
          </div>

          <form onSubmit={handlePasswordSubmit(onPasswordSubmit)} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-dark-300 mb-2">
                Current Password
              </label>
              <div className="relative">
                <input
                  {...registerPassword('currentPassword', {
                    required: 'Current password is required'
                  })}
                  type={showCurrentPassword ? 'text' : 'password'}
                  className="input-field w-full pr-10"
                  placeholder="Enter current password"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  {showCurrentPassword ? (
                    <EyeOff className="h-5 w-5 text-dark-400 hover:text-white" />
                  ) : (
                    <Eye className="h-5 w-5 text-dark-400 hover:text-white" />
                  )}
                </button>
              </div>
              {passwordErrors.currentPassword && (
                <p className="mt-1 text-sm text-primary-500">{passwordErrors.currentPassword.message}</p>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-dark-300 mb-2">
                  New Password
                </label>
                <div className="relative">
                  <input
                    {...registerPassword('password', {
                      required: 'New password is required',
                      minLength: {
                        value: 8,
                        message: 'Password must be at least 8 characters'
                      }
                    })}
                    type={showNewPassword ? 'text' : 'password'}
                    className="input-field w-full pr-10"
                    placeholder="Enter new password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    {showNewPassword ? (
                      <EyeOff className="h-5 w-5 text-dark-400 hover:text-white" />
                    ) : (
                      <Eye className="h-5 w-5 text-dark-400 hover:text-white" />
                    )}
                  </button>
                </div>
                {passwordErrors.password && (
                  <p className="mt-1 text-sm text-primary-500">{passwordErrors.password.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-dark-300 mb-2">
                  Confirm New Password
                </label>
                <div className="relative">
                  <input
                    {...registerPassword('confirmPassword', {
                      required: 'Please confirm your new password',
                      validate: value => value === newPassword || 'Passwords do not match'
                    })}
                    type={showConfirmPassword ? 'text' : 'password'}
                    className="input-field w-full pr-10"
                    placeholder="Confirm new password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-5 w-5 text-dark-400 hover:text-white" />
                    ) : (
                      <Eye className="h-5 w-5 text-dark-400 hover:text-white" />
                    )}
                  </button>
                </div>
                {passwordErrors.confirmPassword && (
                  <p className="mt-1 text-sm text-primary-500">{passwordErrors.confirmPassword.message}</p>
                )}
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={passwordSubmitting}
                className="btn-primary flex items-center justify-center"
              >
                {passwordSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  'Update Password'
                )}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
