import React from 'react';

export default function Navigation() {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md w-full">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[100px] py-4 flex justify-between items-center">
        <div className="text-dark-green font-bold text-xl">
          Social Media Impact
        </div>
        <div className="flex items-center gap-6">
          <a href="#main-issue" className="text-dark-green hover:text-opacity-70 transition-colors">
            The Issue
          </a>
          <a href="#positive-impacts" className="text-dark-green hover:text-opacity-70 transition-colors">
            Positive Impacts
          </a>
          <a href="#negative-impacts" className="text-dark-green hover:text-opacity-70 transition-colors">
            Negative Impacts
          </a>
          <a href="#footer" className="text-dark-green hover:text-opacity-70 transition-colors">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
