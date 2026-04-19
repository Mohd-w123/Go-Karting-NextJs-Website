'use client';

import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* CTA Section */}
      <div className="bg-gradient-to-r from-red-600 to-red-700 py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-3xl md:text-4xl font-bold mb-4">🔥 Ready to Race? Book Now & Feel the Rush!</h3>
            <p className="text-lg mb-6 text-red-50">Don't miss the chance to experience the thrill of a lifetime</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-white text-red-600 font-bold text-lg rounded-lg hover:bg-gray-100 transition-colors"
            >
              Book Now
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Footer Content */}
      <div className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-red-600 mb-4">The RunWay Go Karting</h3>
            <p className="text-gray-400 mb-4">
              Experience the ultimate thrill of go-kart racing with world-class facilities and professional service.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#about" className="hover:text-red-600 transition-colors">About Us</a></li>
              <li><a href="#birthday" className="hover:text-red-600 transition-colors">Packages</a></li>
              <li><a href="#pricing" className="hover:text-red-600 transition-colors">Pricing</a></li>
              <li><a href="#gallery" className="hover:text-red-600 transition-colors">Gallery</a></li>
              {/* <li><a href="#blog" className="hover:text-red-600 transition-colors">Blog</a></li> */}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-lg font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-red-600 transition-colors">Individual Racing</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Corporate Events</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Birthday Parties</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Group Packages</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Private Rentals</a></li>
            </ul>
          </motion.div>

          {/* Contact & Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-lg font-bold mb-4">Get in Touch</h4>
            <ul className="space-y-3 text-gray-400 mb-4">
              <li className="flex items-center gap-2 hover:text-red-600 transition-colors">
                <FaPhone className="text-red-600" />
                <span>+91 87923 65445</span>
              </li>
              <li className="flex items-center gap-2 hover:text-red-600 transition-colors">
                <FaEnvelope className="text-red-600" />
                <span>contact@therunawaygokarting.com</span>
              </li>
              <li className="flex items-start gap-2 text-gray-400">
                <FaMapMarkerAlt className="text-red-600 mt-1" />
                <span>Bangalore, India</span>
              </li>
            </ul>

            {/* Social Media */}
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-gray-400 hover:text-red-600 transition-colors text-xl">
                <FaFacebook />
              </a>
              <a href="#" className="text-gray-400 hover:text-red-600 transition-colors text-xl">
                <FaInstagram />
              </a>
              <a href="#" className="text-gray-400 hover:text-red-600 transition-colors text-xl">
                <FaTwitter />
              </a>
              <a href="#" className="text-gray-400 hover:text-red-600 transition-colors text-xl">
                <FaLinkedin />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-gray-800 pt-8 text-center text-gray-400"
        >
          <p>&copy; 2024 The RunWay Go Karting. All rights reserved. | Designed with ❤️ for racing enthusiasts</p>
        </motion.div>
        </div>
      </div>
    </footer>
  );
}
