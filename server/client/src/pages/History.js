import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

const History = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('token');
        if (token) {
          const res = await api.get('/api/auth');
          setUser(res.data);
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
        setIsAuthenticated(false);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#0F172A]">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#0F172A]">
        <div className="max-w-md w-full text-center">
          <div className="flex flex-col items-center space-y-8">
            {/* Icon */}
            <div className="w-24 h-24 rounded-full bg-gradient-to-r from-yellow-300 to-yellow-500 flex items-center justify-center shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            
            {/* Title */}
            <h1 className="text-3xl font-bold text-white">
              Analysis History
            </h1>
            
            {/* Single Sign In Button */}
            <Link 
              to="/login" 
              className="inline-flex items-center justify-center px-12 py-4 border border-transparent text-xl font-bold rounded-2xl text-black shadow-lg transform transition duration-300 hover:scale-105 animate-gradient-bg"
            >
              Sign In to View History
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // When user is signed in, show actual history content
  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#0F172A]">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-4">
            Welcome back, {user?.name?.split(' ')[0]}!
          </h1>
          <p className="text-lg text-gray-300">
            Here's your analysis history
          </p>
        </div>
        
        {/* Placeholder for actual history content */}
        <div className="bg-gray-800 rounded-lg p-8 text-center">
          <p className="text-gray-300 text-lg">
            Your analysis history will appear here once you start analyzing reviews.
          </p>
          <Link 
            to="/analyze" 
            className="inline-flex items-center justify-center px-8 py-3 mt-4 border border-transparent text-lg font-medium rounded-xl text-black shadow-lg transform transition duration-300 hover:scale-105 animate-gradient-bg"
          >
            Start Analyzing
          </Link>
        </div>
      </div>
    </div>
  );
};

export default History;
