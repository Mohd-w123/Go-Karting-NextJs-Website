'use client';

import { motion } from 'framer-motion';

export default function AboutSection() {
  const features = [
    {
      title: '🏁 Professionally Designed Racing Track',
      description: 'World-class track engineered for maximum safety and thrilling race experience.'
    },
    {
      title: '⚡ High-Performance Go-Karts',
      description: 'State-of-the-art karts with advanced technology and responsive handling.'
    },
    {
      title: '🛡️ International Safety Standards',
      description: 'Comprehensive safety protocols and premium protective gear for all riders.'
    },
    {
      title: '🎯 Perfect for Events & Parties',
      description: 'Ideal venue for corporate outings, birthdays, and team building activities.'
    },
    {
      title: '🌃 Day & Night Racing',
      description: 'Race anytime with our fully equipped day and night racing facilities.'
    },
    {
      title: '🏆 For Everyone',
      description: 'Perfect for first-time riders, racing enthusiasts, and professional racers.'
    }
  ];

  return (
    <section id="about" className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Driven by Passion. Built for Speed.
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            At The RunWay, we are passionate about motorsports and delivering a world-class karting experience. Located in Bangalore, our track is engineered to provide maximum thrill while maintaining the highest safety standards.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mb-4">
                <span className="text-white font-bold text-lg">{index + 1}</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
