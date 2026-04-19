'use client';

import { motion } from 'framer-motion';

export default function GallerySection() {
  const galleryItems = [
    { id: 1, title: 'Professional Track', image: '/img/gallery-1.jpg' },
    { id: 2, title: 'Advanced Karts', image: '/img/gallery-2.jpg' },
    { id: 3, title: 'Night Racing', image: '/img/gallery-3.jpg' },
    { id: 4, title: 'Trophy Winners', image: '/img/gallery-4.jpg' },
    { id: 5, title: 'Family Fun', image: '/img/gallery-5.jpg' },
    { id: 6, title: 'Corporate Events', image: '/img/gallery-6.jpg' }
  ];

  return (
    <section id="gallery" className="py-20 px-4 bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Gallery
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Check out the action and excitement at The Runway Go Karting.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="relative overflow-hidden rounded-lg group cursor-pointer h-64"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div className="text-white">
                  <h3 className="text-xl font-bold">{item.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <button className="px-8 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-colors">
            View All Photos
          </button>
        </motion.div>
      </div>
    </section>
  );
}
