'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FaBars, FaTimes } from 'react-icons/fa';

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-red-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo / Brand */}
          <div className="flex-shrink-0 flex items-center gap-3">
            <img
              src="/logo.png"
              alt="The Runway Go Karting"
              className="h-16 w-auto object-contain"
            />
            <Link href="#" className="text-white font-bold text-xl tracking-wider hidden sm:block">
              THE RUNWAY
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="#about"
              className="text-white hover:text-gray-200 transition-colors font-medium"
            >
              About Us
            </Link>
            <Link
              href="#birthday"
              className="text-white hover:text-gray-200 transition-colors font-medium"
            >
              Packages
            </Link>
            <Link
              href="#pricing"
              className="text-white hover:text-gray-200 transition-colors font-medium"
            >
              Price
            </Link>
            <Link
              href="#gallery"
              className="text-white hover:text-gray-200 transition-colors font-medium"
            >
              Gallery
            </Link>
            {/* <Link
              href="#blog"
              className="text-white hover:text-gray-200 transition-colors font-medium"
            >
              Blog Posts
            </Link> */}
          </div>

          {/* Book Now Button */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              className="px-6 py-2 border-2 border-white text-white font-bold rounded hover:bg-white hover:text-red-600 transition-colors"
            >
              BOOK NOW
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white hover:text-gray-200 transition-colors"
            >
              {mobileMenuOpen ? <FaTimes size={28} /> : <FaBars size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-6 space-y-3">
            <Link
              href="#about"
              className="block text-white hover:text-gray-200 transition-colors font-medium py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              About Us
            </Link>
            <Link
              href="#birthday"
              className="block text-white hover:text-gray-200 transition-colors font-medium py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Packages
            </Link>
            <Link
              href="#pricing"
              className="block text-white hover:text-gray-200 transition-colors font-medium py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Price
            </Link>
            <Link
              href="#gallery"
              className="block text-white hover:text-gray-200 transition-colors font-medium py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Gallery
            </Link>
            <Link
              href="#blog"
              className="block text-white hover:text-gray-200 transition-colors font-medium py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Blog Posts
            </Link>
            <button
              className="w-full mt-4 px-6 py-2 border-2 border-white text-white font-bold rounded hover:bg-white hover:text-red-600 transition-colors"
            >
              BOOK NOW
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
