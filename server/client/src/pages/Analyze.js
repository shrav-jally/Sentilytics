import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Analyze = () => {
  const [url, setUrl] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [user, setUser] = useState(null);
  
  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    if (token) {
      // Fetch user data if needed
      const fetchUser = async () => {
        try {
          const response = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:5001'}/api/auth`, {
            headers: {
              'x-auth-token': token
            }
          });
          const userData = await response.json();
          setUser(userData);
        } catch (error) {
          console.error('Error fetching user data:', error);
        }
      };
      fetchUser();
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsAnalyzing(true);
    setError(null);
    setResult(null);
    
    try {
      // This would be replaced with an actual API call to your sentiment analysis endpoint
      // For now, we'll simulate a response after a delay
      setTimeout(() => {
        // Simulate a sentiment analysis result
        const mockResult = {
          sentiment: Math.random() > 0.5 ? 'positive' : 'negative',
          score: (Math.random() * 100).toFixed(2),
          keywords: ['technology', 'innovation', 'design', 'user experience'],
          summary: 'This is a simulated sentiment analysis result. In a real application, this would contain an actual analysis of the content found at the provided URL.'
        };
        
        setResult(mockResult);
        setIsAnalyzing(false);
      }, 2000);
    } catch (err) {
      setError('An error occurred while analyzing the URL. Please try again.');
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col py-12 px-4 sm:px-6 lg:px-8 bg-[#0F172A]">
      <div className="max-w-4xl mx-auto w-full space-y-12">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#FACC15] drop-shadow-lg">Analyze Sentiment</h1>
          <p className="mt-4 text-xl text-[#F1F5F9]">
            Enter any URL to analyze the sentiment of its content
          </p>
        </div>

        <div className="bg-gray-800/20 backdrop-blur-md p-8 rounded-xl shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="url" className="block text-lg font-medium text-[#F1F5F9]">
                URL to Analyze
              </label>
              <div className="mt-2">
                <input
                  id="url"
                  name="url"
                  type="url"
                  required
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://example.com"
                  className="block w-full rounded-md border-0 py-3 px-4 bg-gray-700 text-[#F1F5F9] shadow-sm ring-1 ring-inset ring-gray-600 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-[#FACC15]"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={isAnalyzing}
                className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-black bg-[#FACC15] hover:bg-yellow-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 disabled:opacity-70 disabled:cursor-not-allowed transition duration-300 transform hover:scale-105"
              >
                {isAnalyzing ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Analyzing...
                  </>
                ) : (
                  'Analyze Now'
                )}
              </button>
            </div>
          </form>

          {error && (
            <div className="mt-8 p-4 bg-red-900/50 border border-red-700 text-red-300 rounded-md">
              {error}
            </div>
          )}

          {result && (
            <div className="mt-8 p-6 bg-gray-800/30 backdrop-blur-sm rounded-lg shadow-md">
              <h2 className="text-2xl font-bold text-[#FACC15] mb-4">Analysis Results</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-700/50 backdrop-blur-md p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-[#F1F5F9] mb-2">Sentiment</h3>
                  <div className="flex items-center space-x-3">
                    {result.sentiment === 'positive' ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )}
                    <span className="text-xl font-bold capitalize text-[#F1F5F9]">{result.sentiment}</span>
                  </div>
                </div>
                
                <div className="bg-gray-700/50 backdrop-blur-md p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-[#F1F5F9] mb-2">Confidence Score</h3>
                  <div className="relative pt-1">
                    <div className="overflow-hidden h-4 text-xs flex rounded-full bg-gray-600">
                      <div 
                        style={{ width: `${result.score}%` }}
                        className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-[#FACC15]"
                      ></div>
                    </div>
                    <div className="text-right mt-1 text-lg font-bold text-[#F1F5F9]">{result.score}%</div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 bg-gray-700/50 backdrop-blur-md p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-[#F1F5F9] mb-2">Key Topics</h3>
                <div className="flex flex-wrap gap-2">
                  {result.keywords.map((keyword, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 bg-gray-600 text-[#F1F5F9] rounded-full text-sm"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="mt-6 bg-gray-700/50 backdrop-blur-md p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-[#F1F5F9] mb-2">Summary</h3>
                  <p className="text-[#F1F5F9]">{result.summary}</p>
                </div>
                
                {user && (
                  <div className="mt-6 flex justify-center">
                    <button 
                      className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-black bg-[#FACC15] hover:bg-yellow-400 shadow-lg transition duration-300"
                      onClick={() => alert('Analysis saved to history!')}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                      </svg>
                      Save to History
                    </button>
                  </div>
                )}
            </div>
          )}
        </div>

        <div className="flex justify-center">
          <Link 
            to="/" 
            className="inline-flex items-center justify-center px-6 py-2 border border-transparent text-base font-medium rounded-md text-[#F1F5F9] bg-transparent hover:text-[#FACC15] backdrop-blur-sm transition duration-300"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Analyze;