import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showAuthError, setShowAuthError] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('token');
        if (token) {
          const res = await api.get('/api/auth');
          setUser(res.data);
          setIsAuthenticated(true);
          // Pre-fill user's name and email if authenticated
          setFormData(prev => ({
            ...prev,
            name: res.data.name || '',
            email: res.data.email || ''
          }));
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
        setIsAuthenticated(false);
        setUser(null);
      }
    };

    checkAuth();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear auth error when user starts typing
    if (showAuthError) {
      setShowAuthError(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Check if user is authenticated
    if (!isAuthenticated) {
      setShowAuthError(true);
      return;
    }

    setIsSubmitting(true);
    
    // Create mailto link with form data using authenticated user's email
    const subject = encodeURIComponent(formData.subject || 'Contact from Sentilytics Website');
    const body = encodeURIComponent(
      `From: ${formData.name} (${user.email})\n\nMessage:\n${formData.message}\n\n---\nSent via Sentilytics Contact Form by authenticated user`
    );
    
    const mailtoLink = `mailto:contact.sentilytics@gmail.com?subject=${subject}&body=${body}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    setIsSubmitting(false);
    setSubmitStatus('success');
    
    // Reset form after a delay
    setTimeout(() => {
      setFormData(prev => ({ 
        ...prev, 
        subject: '', 
        message: '' 
      })); // Keep name and email pre-filled
      setSubmitStatus(null);
    }, 3000);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#0F172A]">
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-white mb-6">We'd love to hear from you!</h1>
          <div className="flex items-center justify-center space-x-2">
            <span className="text-gray-400">📧</span>
            <span className="text-[#FACC15] font-medium">contact.sentilytics@gmail.com</span>
          </div>
        </div>

        {/* Enhanced Contact Form */}
        <div className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-lg rounded-3xl p-10 border border-gray-700/30 shadow-2xl shadow-black/20">
          {/* Authentication Error */}
          {showAuthError && (
            <div className="mb-6 bg-red-500/10 border border-red-500/30 rounded-xl p-4 text-center">
              <p className="text-red-400 font-medium mb-3">
                🔒 You have to sign in to send messages
              </p>
              <Link 
                to="/login"
                className="inline-flex items-center justify-center px-6 py-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 rounded-lg text-red-300 font-medium transition duration-200"
              >
                Sign In Now
              </Link>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Name and Email Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-200 mb-3">
                  Your Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  disabled={!isAuthenticated}
                  className="w-full px-5 py-4 bg-gray-700/60 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-3 focus:ring-[#FACC15]/50 focus:border-[#FACC15] transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder={isAuthenticated ? "Enter your name" : "Sign in to enable"}
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-200 mb-3">
                  Your Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  disabled={!isAuthenticated}
                  className="w-full px-5 py-4 bg-gray-700/60 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-3 focus:ring-[#FACC15]/50 focus:border-[#FACC15] transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder={isAuthenticated ? "Enter your email" : "Sign in to enable"}
                />
              </div>
            </div>

            {/* Subject */}
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                Subject *
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FACC15] focus:border-transparent transition duration-200"
                placeholder="What's this about?"
              />
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FACC15] focus:border-transparent transition duration-200 resize-none"
                placeholder="Tell us what's on your mind..."
              />
            </div>

            {/* Submit Button */}
            <div className="flex flex-col items-center space-y-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full md:w-auto inline-flex items-center justify-center px-12 py-4 border border-transparent text-lg font-bold rounded-2xl text-black shadow-lg transform transition duration-300 hover:scale-105 animate-gradient-bg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Opening Email...
                  </>
                ) : (
                  'Send Message'
                )}
              </button>

              {submitStatus === 'success' && (
                <div className="text-green-400 text-center">
                  <p className="flex items-center justify-center space-x-2">
                    <span>✓</span>
                    <span>Email client opened! Your message is ready to send.</span>
                  </p>
                </div>
              )}
            </div>
          </form>
        </div>

        {/* Additional Info */}
        <div className="mt-8 text-center text-gray-400 text-sm">
          <p>* Required fields</p>
          <p className="mt-2">
            Clicking "Send Message" will open your default email client with your message pre-filled.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;