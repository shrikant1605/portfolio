import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center h-full w-full py-8">
      <div className="w-8 h-8 border-4 border-muted border-t-accent rounded-full animate-spin"></div>
    </div>
  );
};

export default LoadingSpinner;
