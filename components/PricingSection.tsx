'use client';

import { motion } from 'framer-motion';

export default function PricingSection() {
  const services = [
    {
      icon: '🚗',
      title: 'Arrive & Drive',
      description: 'Perfect for individuals or small groups. Walk in, gear up, and hit the track.'
    },
    {
      icon: '👥',
      title: 'Group Bookings',
      description: 'Ideal for friends, families, and celebrations. Get exclusive slots and discounted rates.'
    },
    {
      icon: '🏢',
      title: 'Corporate Events',
      description: 'Boost team spirit with adrenaline-packed racing events. Custom packages available.'
    },
    {
      icon: '🎉',
      title: 'Birthday Parties',
      description: 'Make your special day unforgettable with racing, fun, and celebration.'
    },
    {
      icon: '🏆',
      title: 'Professional Racing',
      description: 'For serious racers looking to improve lap times and compete professionally.'
    },
    {
      icon: '🎬',
      title: 'Track Rentals',
      description: 'Exclusive full-track booking for private events, shoots, or competitions.'
    }
  ];

  return (
    <section id="pricing" className="py-20 px-4 bg-gradient-to-r from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Race Your Way
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the perfect package for your karting adventure.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <div className="text-4xl mb-4">
                {item.icon}
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {item.title}
              </h3>

              <p className="text-gray-600 mb-6">
                {item.description}
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-2 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-colors"
              >
                Learn More
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
