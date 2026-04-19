'use client';

import { motion } from 'framer-motion';
import { FaCalendarAlt, FaUser } from 'react-icons/fa';

export default function BlogSection() {
  const posts = [
    {
      id: 1,
      title: 'Racing Tips for Beginners',
      excerpt: 'Learn essential techniques to improve your lap times and racing skills.',
      author: 'John Racer',
      date: 'April 15, 2024',
      category: 'Tips & Tricks'
    },
    {
      id: 2,
      title: 'Safety First: Go Kart Edition',
      excerpt: 'A comprehensive guide to staying safe while enjoying an adrenaline-packed race.',
      author: 'Sarah Safety',
      date: 'April 10, 2024',
      category: 'Safety'
    },
    {
      id: 3,
      title: 'Champion Spotlight: Meet Our Winners',
      excerpt: 'Celebrating the outstanding achievements of our monthly racing champions.',
      author: 'Mike Champion',
      date: 'April 5, 2024',
      category: 'Community'
    }
  ];

  return (
    <section id="blog" className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Blog Posts
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Stay updated with the latest news, tips, and stories from the racing world.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="h-48 bg-gradient-to-r from-red-600 to-red-500 flex items-center justify-center">
                <div className="text-6xl">📰</div>
              </div>

              <div className="p-6">
                <div className="inline-block bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-bold mb-3">
                  {post.category}
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {post.title}
                </h3>

                <p className="text-gray-600 mb-4 line-clamp-2">
                  {post.excerpt}
                </p>

                <div className="space-y-2 text-sm text-gray-500 mb-4 border-t pt-4">
                  <div className="flex items-center gap-2">
                    <FaUser className="text-red-600" />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaCalendarAlt className="text-red-600" />
                    <span>{post.date}</span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full py-2 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-colors"
                >
                  Read More
                </motion.button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
