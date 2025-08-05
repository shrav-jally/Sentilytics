import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import sentilyticsLogo from '../assets/WhatsApp Image 2025-07-29 at 7.50.14 PM.png';
import api from '../utils/api';

const TypingAnimation = ({ text, speed = 100 }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timer = setTimeout(() => {
        setDisplayedText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, speed);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, text, speed]);

  useEffect(() => {
    // Reset animation when text changes
    setDisplayedText('');
    setCurrentIndex(0);
  }, [text]);

  return (
    <span className="text-xl font-medium text-white">
      {displayedText}
      <span className="animate-pulse">|</span>
    </span>
  );
};

const Home = () => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const features = [
    {
      icon: "🔗",
      title: "URL Input",
      description: "User pastes a product/movie link, e.g., Amazon or IMDb"
    },
    {
      icon: "🕸️",
      title: "Auto Web Scraping",
      description: "Extracts reviews using smart scraping tools"
    },
    {
      icon: "🎭",
      title: "Multi-Emotion Detection",
      description: "Not just +/−, but anger, joy, fear, surprise, etc."
    },
    {
      icon: "📈",
      title: "Sentiment Timeline",
      description: "Shows how sentiment changed over time"
    },
    {
      icon: "🤖",
      title: "LLM Summarizer",
      description: "\"In one line\" summary using GPT/Gemini"
    },
    {
      icon: "💬",
      title: "Review Tone Suggestor",
      description: "Tells sellers or creators how users perceive them"
    }
  ];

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
      }
    };

    checkAuth();
  }, []);

  return (
    <div className="bg-[#0F172A]">
      {/* First Section - Logo, Tagline, Hello User, Analyze Now */}
      <div className="min-h-screen flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl w-full text-center flex flex-col items-center">
          {/* Logo + Tagline Group */}
          <div className="flex flex-col items-center space-y-2">
            <div className="flex justify-center ml-8">
              <img 
                src={sentilyticsLogo} 
                alt="Sentilytics Logo" 
                className="h-48 w-auto rounded-2xl shadow-md"
              />
            </div>
            <div className="text-center">
              <TypingAnimation 
                text="Skip the Scroll, We Summarize Reviews for You" 
                speed={100}
              />
            </div>
          </div>
          
          {/* 100px spacing between groups */}
          <div style={{ height: '100px' }}></div>
          
          {/* Hello User + Analyze Now Group */}
          <div className="flex flex-col items-center space-y-4">
            <div className="text-center">
              <span className="text-2xl font-medium text-[#FACC15]">
                {isAuthenticated && user ? `Hello ${user.name.split(' ')[0]}!` : 'Hello User!'}
              </span>
            </div>
            
            <Link 
              to="/analyze" 
              className="inline-flex items-center justify-center px-16 py-6 border border-transparent text-2xl font-bold rounded-2xl text-black shadow-lg transform transition duration-300 hover:scale-105 animate-gradient-bg"
            >
              Analyze Now
            </Link>
          </div>
        </div>
      </div>
      
      {/* Second Section - Features (Requires Scrolling) */}
      <div className="min-h-screen flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-[#FACC15]/30 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-lg hover:shadow-[#FACC15]/10"
              >
                <div className="flex flex-col items-center text-center space-y-6">
                  <div className="text-5xl mb-2">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-[#FACC15]">
                    {feature.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;