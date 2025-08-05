import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../utils/api';
import sentilyticsLogo from '../assets/WhatsApp Image 2025-07-29 at 7.50.14 PM.png';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('token');
        
        if (!token) {
          navigate('/login');
          return;
        }

        // Using the api utility instead of fetch directly
        const res = await api.get('/api/auth');
        setUser(res.data);
      } catch (err) {
        console.error('Error fetching user data:', err);
        // Token is invalid or other error
        localStorage.removeItem('token');
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F172A] py-12 px-4 sm:px-6 lg:px-8 starry-background">
      <div className="max-w-4xl mx-auto bg-gray-800/20 backdrop-blur-md rounded-xl shadow-xl overflow-hidden">
        <div className="p-8">
          {user && (
            <div className="space-y-8">
              {/* Profile Header */}
              <div className="text-center pb-6">
                <div className="flex flex-col items-center mb-4">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full bg-[#392b5e] p-1 shadow-lg mb-4">
                      <img 
                        src={user.googleId 
                          ? `https://lh3.googleusercontent.com/a/${user.googleId}=s200-c` 
                          : user.profilePicture || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=392b5e&color=fff&size=200`
                        }
                        alt={`${user.name}'s profile`}
                        className="w-full h-full rounded-full object-cover"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=392b5e&color=fff&size=200`;
                        }}
                      />
                    </div>
                  </div>
                  <h1 className="text-3xl font-bold text-[#F1F5F9] drop-shadow-lg">
                    Welcome, {user.name}!
                  </h1>
                  <p className="mt-3 text-xl text-[#F1F5F9]/90 font-light">
                    Understand Sentiment from Any URL
                  </p>
                </div>
              </div>

              {/* Account Information */}
              <div className="bg-[#392b5e]/80 p-6 rounded-lg backdrop-blur-sm shadow-lg border border-[#392b5e]/40">
                <h3 className="text-lg font-medium text-[#FACC15] mb-4 border-b border-[#FACC15]/20 pb-2">
                  Account Information
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-[#392b5e]/60 rounded-lg">
                    <span className="text-[#F1F5F9]/80">Email:</span> 
                    <span className="font-medium text-[#F1F5F9]">{user.email}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-[#392b5e]/60 rounded-lg">
                    <span className="text-[#F1F5F9]/80">Account Type:</span> 
                    <div className="flex items-center">
                      {user.googleId ? (
                        <>
                          <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg">
                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                          </svg>
                          <span className="font-medium text-[#F1F5F9]">Google Account</span>
                        </>
                      ) : (
                        <span className="font-medium text-[#F1F5F9]">Email & Password</span>
                      )}
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-[#392b5e]/60 rounded-lg">
                    <span className="text-[#F1F5F9]/80">Member Since:</span> 
                    <span className="font-medium text-[#F1F5F9]">{new Date(user.date).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-[#392b5e]/80 p-6 rounded-lg backdrop-blur-sm shadow-lg border border-[#392b5e]/40">
                <h3 className="text-lg font-medium text-[#FACC15] mb-4 border-b border-[#FACC15]/20 pb-2">
                  Quick Actions
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Link 
                    to="/analyze" 
                    className="flex items-center justify-center p-4 bg-[#392b5e]/70 rounded-lg backdrop-blur-sm shadow-lg hover:bg-[#392b5e]/90 transition duration-300 border border-[#392b5e]/40 hover:border-[#FACC15]/30"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-[#FACC15]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                    <span className="text-[#F1F5F9] font-medium">Analyze New URL</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center justify-center p-4 bg-[#392b5e]/70 rounded-lg backdrop-blur-sm shadow-lg hover:bg-[#392b5e]/90 transition duration-300 border border-[#392b5e]/40 hover:border-red-400/30"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    <span className="text-[#F1F5F9] font-medium">Logout</span>
                  </button>
                </div>
              </div>

              {/* Footer */}
              <div className="bg-gray-700/20 rounded-lg backdrop-blur-sm shadow-lg text-center border border-gray-600/20 p-6">
                <img 
                  src={sentilyticsLogo} 
                  alt="Sentilytics Illustration" 
                  className="h-24 mx-auto opacity-80 mb-4 rounded-lg"
                />
                <p className="text-[#F1F5F9]/90">Thank you for using Sentilytics!</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;