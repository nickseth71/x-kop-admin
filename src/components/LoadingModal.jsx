import React from 'react';
import { useLoading } from '../shared/LoadingProvider';

function LoadingModal() {
  const { loading } = useLoading();

  if (!loading) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-80 z-50">
      <div className="bg-white p-8 rounded-lg shadow-lg flex flex-col items-center space-y-4">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <span className="text-gray-800 text-xl font-semibold">Loading...</span>
        <p className="text-gray-600 text-sm">Please wait while we process your request.</p>
      </div>
    </div>
  );
}

export default LoadingModal;