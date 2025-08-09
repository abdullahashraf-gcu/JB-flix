import React from 'react';

export const Loader = ({ size = 'medium', text = 'Loading...' }) => {
  const sizeClasses = {
    small: 'w-4 h-4',
    medium: 'w-8 h-8',
    large: 'w-12 h-12'
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[200px] space-y-4">
      <div className={`${sizeClasses[size]} animate-spin rounded-full border-4 border-dark-700 border-t-primary-500`}></div>
      {text && <p className="text-dark-400 text-sm">{text}</p>}
    </div>
  );
};
