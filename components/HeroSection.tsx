'use client';

import { motion } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';

export default function HeroSection() {
  const scrollToSection = () => {
    const element = document.getElementById('about');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center pt-20 px-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-600 opacity-10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600 opacity-10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Logo/Graphic Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex items-center justify-center"
          >
            <div className="relative w-full h-96 flex items-center justify-center">
              {/* Go Kart SVG Icon */}
              <svg className="w-full max-w-sm h-auto" viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg">
                {/* Checkered flag background */}
                <g opacity="0.1">
                  <rect x="10" y="20" width="20" height="20" fill="black" />
                  <rect x="30" y="20" width="20" height="20" fill="white" />
                  <rect x="50" y="20" width="20" height="20" fill="black" />
                  <rect x="70" y="20" width="20" height="20" fill="white" />
                  <rect x="90" y="20" width="20" height="20" fill="black" />
                  <rect x="110" y="20" width="20" height="20" fill="white" />
                  <rect x="130" y="20" width="20" height="20" fill="black" />
                  <rect x="150" y="20" width="20" height="20" fill="white" />
                </g>
                
                {/* Go Kart body */}
                <ellipse cx="100" cy="90" rx="80" ry="40" fill="#DC2626" opacity="0.9" />
                <rect x="30" y="80" width="140" height="25" rx="5" fill="#0066CC" />
                
                {/* Wheels */}
                <circle cx="50" cy="110" r="12" fill="#333" />
                <circle cx="150" cy="110" r="12" fill="#333" />
                <circle cx="50" cy="110" r="8" fill="#888" />
                <circle cx="150" cy="110" r="8" fill="#888" />
                
                {/* Helmet/Driver */}
                <circle cx="100" cy="50" r="18" fill="#DC2626" />
                <path d="M 82 50 Q 82 40 100 40 Q 118 40 118 50" fill="#333" />
                
                {/* Speed lines */}
                <line x1="20" y1="85" x2="5" y2="85" stroke="#DC2626" strokeWidth="3" />
                <line x1="25" y1="95" x2="10" y2="95" stroke="#DC2626" strokeWidth="2" />
                <line x1="20" y1="105" x2="5" y2="105" stroke="#DC2626" strokeWidth="3" />
              </svg>
            </div>
          </motion.div>

          {/* Text Content Side */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-2 text-white">
              THE RUNWAY
            </h1>
            <p className="text-2xl md:text-3xl font-bold mb-6 text-red-600">
              GO KARTING
            </p>
            <p className="text-lg text-gray-400 mb-8 leading-relaxed">
              Get behind the wheel and experience the ultimate adrenaline rush. Our premium go-karts and world-class track offer the perfect venue for racing enthusiasts of all levels.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-colors text-lg"
              >
                BOOK NOW
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 border-2 border-red-600 text-red-600 font-bold rounded-lg hover:bg-red-600 hover:text-white transition-colors text-lg"
              >
                Learn More
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Down Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex justify-center mt-16"
        >
          <button
            onClick={scrollToSection}
            className="text-red-600 hover:text-red-500 transition-colors"
          >
            <FaChevronDown size={32} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
