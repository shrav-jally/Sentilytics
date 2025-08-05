import React from 'react';

const About = () => {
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
      icon: "🌐",
      title: "Word Clouds",
      description: "Visual highlight of frequent positive/negative terms"
    },
    {
      icon: "🤖",
      title: "LLM Summarizer",
      description: "\"In one line\" summary using GPT/Gemini"
    },
    {
      icon: "🔍",
      title: "Fake Review Detection",
      description: "Detects bot-generated or spammy reviews"
    },
    {
      icon: "💬",
      title: "Review Tone Suggestor",
      description: "Tells sellers or creators how users perceive them"
    },
    {
      icon: "🌗",
      title: "Dark Mode + Clean UX",
      description: "Good design = more points during evaluation"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#0F172A]">
      <div className="max-w-6xl w-full">
        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 hover:border-[#FACC15]/30 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-lg hover:shadow-[#FACC15]/10"
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="text-4xl mb-2">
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
  );
};

export default About;