'use client';

import { motion } from 'framer-motion';
import { FaGift, FaClock, FaUsers, FaTrophy } from 'react-icons/fa';
import { useState, useEffect } from 'react';
import BookingForm from './BookingForm';


export default function BirthdaySection() {
  const [showBookingForm, setShowBookingForm] = useState(false);
  
  const packages = [
    {
      name: 'STARTER PACK',
      price: '₹3,999',
      duration: '45 mins',
      guests: 'Up to 8',
      features: ['3 races per guest', 'Basic refreshments', 'Commemorative certificate']
    },
    {
      name: 'DELUXE PACK',
      price: '₹6,999',
      duration: '2 hours',
      guests: 'Up to 12',
      features: ['4 races per guest', 'Lunch & refreshments', 'Party decorations', 'Trophy for winner'],
      popular: true
    },
    {
      name: 'PREMIUM PACK',
      price: '₹9,999',
      duration: '3 hours',
      guests: 'Up to 15',
      features: ['5 races per guest', 'Premium lunch', 'Full decorations', 'Trophies & medals', 'Photo album']
    }
  ];

  return (
    <section id="birthday" className="py-20 px-4 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 flex items-center justify-center gap-3">
            <FaGift className="text-red-600" /> Packages
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Celebrate your special day with speed, thrills, and unforgettable memories.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`rounded-lg p-8 transition-all ${
                pkg.popular
                  ? 'bg-red-600 transform md:scale-105 shadow-2xl'
                  : 'bg-gray-800 border-2 border-gray-700'
              }`}
            >
              {pkg.popular && (
                <div className="bg-yellow-400 text-gray-900 px-4 py-1 rounded-full w-fit mb-4 font-bold text-sm">
                  MOST POPULAR
                </div>
              )}
              <h3 className="text-2xl font-bold mb-4">{pkg.name}</h3>
              <div className="text-4xl font-bold mb-4">{pkg.price}</div>
              
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2">
                  <FaClock /> {pkg.duration}
                </div>
                <div className="flex items-center gap-2">
                  <FaUsers /> {pkg.guests} guests
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-lg">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 font-bold rounded-lg transition-colors ${
                pkg.popular
                  ? 'bg-white text-red-600 hover:bg-gray-100'
                  : 'bg-red-600 text-white hover:bg-red-700'
              }`}
              onClick={() => setShowBookingForm(true)}
              >
                BOOK PARTY
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <BookingForm 
        isOpen={showBookingForm} 
        onClose={() => setShowBookingForm(false)} 
      />
    </section>
  );
}
