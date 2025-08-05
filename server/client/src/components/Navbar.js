import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import api from '../utils/api';

const Navbar = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('token');
        if (token) {
          // Verify token and get user data
          const res = await api.get('/api/auth');
          setUser(res.data);
          setIsAuthenticated(true);
        } else {
          setIsAuthenticated(false);
          setUser(null);
        }
      } catch (err) {
        console.error('Auth check failed:', err);
        setIsAuthenticated(false);
        setUser(null);
        localStorage.removeItem('token');
      }
    };

    checkAuth();
  }, [location]); // Re-check when location changes (important for OAuth flow)

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    setUser(null);
    navigate('/login');
  };

  return (
    <nav className="absolute top-0 left-0 right-0 z-10 py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-bold shiny-text">Sentilytics</span>
            </Link>
          </div>
          <div className="flex items-center">
            <div className="hidden md:flex md:items-center md:space-x-6">
              <Link to="/" className="shiny-text hover:from-yellow-400 hover:to-yellow-600 px-3 py-2 text-sm font-medium transition duration-300">
                Home
              </Link>
              <Link to="/analyze" className="shiny-text hover:from-yellow-400 hover:to-yellow-600 px-3 py-2 text-sm font-medium transition duration-300">
                Analyze
              </Link>
              <Link to="/history" className="shiny-text hover:from-yellow-400 hover:to-yellow-600 px-3 py-2 text-sm font-medium transition duration-300">
                History
              </Link>
              <Link to="/contact" className="shiny-text hover:from-yellow-400 hover:to-yellow-600 px-3 py-2 text-sm font-medium transition duration-300">
                Contact
              </Link>
              
              {isAuthenticated ? (
                <>
                  <button 
                    onClick={handleLogout}
                    className="shiny-text hover:from-yellow-400 hover:to-yellow-600 px-3 py-2 text-sm font-medium transition duration-300 bg-transparent border-none cursor-pointer"
                  >
                    Logout
                  </button>
                  <Link to="/dashboard" className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-yellow-300 to-yellow-500 flex items-center justify-center shadow-md hover:shadow-lg transition duration-300 relative overflow-hidden">
                      {user && user.name ? (
                        <>
                          <img 
                            src={user.googleId 
                              ? `https://lh3.googleusercontent.com/a/${user.googleId}=s96-c` 
                              : user.profilePicture || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=392b5e&color=fff&size=96`
                            }
                            alt={`${user.name}'s profile`}
                            className="w-full h-full object-cover rounded-full"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=392b5e&color=fff&size=96`;
                            }}
                          />
                          <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                            {user.name}
                          </div>
                        </>
                      ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      )}
                    </div>
                  </Link>
                </>
              ) : (
                <Link to="/login">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-yellow-300 to-yellow-500 flex items-center justify-center shadow-md hover:shadow-lg transition duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;