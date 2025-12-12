// Components/LoadingScreen.jsx
import React from 'react';

const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 bg-gray-950 flex items-center justify-center z-50">
      <div className="text-center">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
          <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin absolute top-0 left-0 -rotate-45"></div>
        </div>
        <div className="text-white text-lg mt-4 tracking-wider">LOADING PORTFOLIO</div>
        <div className="text-blue-400 text-sm mt-2">Yadhukrishna A</div>
      </div>
    </div>
  );
};

export default LoadingScreen;