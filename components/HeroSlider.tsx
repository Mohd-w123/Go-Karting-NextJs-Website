'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import BookingForm from './BookingForm';

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showBookingForm, setShowBookingForm] = useState(false);

  const slides = [
    {
      id: 1,
      image: '/img/slider-1.jpg',
      title: '🔥 Feel the Speed. Own the Track.',
      description: 'Experience adrenaline like never before at The RunWay — Bangalore\'s most thrilling go-karting destination built for speed lovers, racers, and unforgettable moments.',
    },
    {
      id: 2,
      image: '/img/slider-2.jpg',
      title: 'High-Performance Go-Karts',
      description: 'Professional-grade go-karts engineered for speed and built for your safety',
    },
    {
      id: 3,
      image: '/img/slider-3.jpg',
      title: 'Day & Night Racing',
      description: 'Race anytime, anywhere. Experience the thrill by day or night with our world-class facilities',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <>
      <section className="relative w-full h-screen overflow-hidden bg-black">
        {/* Slides */}
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-800 ease-in-out ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* Image using Next.js Image */}
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className="object-cover"
              priority={index === 0}
              sizes="100vw"
            />

            {/* Content Overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-10 bg-gradient-to-b from-black/40 via-transparent to-black/40">
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-lg">
                {slide.title}
              </h1>
              <p className="text-lg md:text-2xl text-gray-100 max-w-2xl drop-shadow-md mb-8">
                {slide.description}
              </p>
              <button
                onClick={() => setShowBookingForm(true)}
                className="px-8 py-3 bg-red-600 text-white font-bold text-lg rounded-lg hover:bg-red-700 transition-colors shadow-lg"
              >
                Book Your Ride 🏁
              </button>
            </div>
          </div>
        ))}

        {/* Navigation - Left */}
        <button
          onClick={prevSlide}
          className="absolute left-6 top-1/2 -translate-y-1/2 z-30 bg-white/50 hover:bg-white/75 text-red-600 p-3 rounded-full transition-all duration-200"
          aria-label="Previous slide"
        >
          <FaChevronLeft size={24} />
        </button>

        {/* Navigation - Right */}
        <button
          onClick={nextSlide}
          className="absolute right-6 top-1/2 -translate-y-1/2 z-30 bg-white/50 hover:bg-white/75 text-red-600 p-3 rounded-full transition-all duration-200"
          aria-label="Next slide"
        >
          <FaChevronRight size={24} />
        </button>

        {/* Pagination Dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-3 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? 'bg-red-600 w-8'
                  : 'bg-white/60 w-3 hover:bg-white/80'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 text-white text-opacity-75 z-30 animate-bounce">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </section>

      {/* Booking Form */}
      <BookingForm isOpen={showBookingForm} onClose={() => setShowBookingForm(false)} />
    </>
  );
}