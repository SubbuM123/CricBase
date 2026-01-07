import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav className="bg-indigo-600 shadow-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 justify-between">
          <div className="flex space-x-8">
            <Link
              to="/"
              className={`inline-flex items-center px-1 pt-1 text-sm font-medium ${
                isActive('/')
                  ? 'border-b-2 border-white text-white'
                  : 'text-indigo-100 hover:text-white hover:border-b-2 hover:border-indigo-300'
              }`}
            >
              Home
            </Link>
            <Link
              to="/adv-stats"
              className={`inline-flex items-center px-1 pt-1 text-sm font-medium ${
                isActive('/adv-stats')
                  ? 'border-b-2 border-white text-white'
                  : 'text-indigo-100 hover:text-white hover:border-b-2 hover:border-indigo-300'
              }`}
            >
              Quick Stats
            </Link>
            <Link
              to="/live-api"
              className={`inline-flex items-center px-1 pt-1 text-sm font-medium ${
                isActive('/live-api')
                  ? 'border-b-2 border-white text-white'
                  : 'text-indigo-100 hover:text-white hover:border-b-2 hover:border-indigo-300'
              }`}
            >
              Live Games
            </Link>
            <Link
              to="/format-chart"
              className={`inline-flex items-center px-1 pt-1 text-sm font-medium ${
                isActive('/format-chart')
                  ? 'border-b-2 border-white text-white'
                  : 'text-indigo-100 hover:text-white hover:border-b-2 hover:border-indigo-300'
              }`}
            >
              Visualizations
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
