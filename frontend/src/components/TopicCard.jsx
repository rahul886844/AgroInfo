import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function TopicCard({ topic }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="bg-white rounded-xl shadow p-4"
    >
      <Link to={`/topic/${topic.slug}`} className="block">
        <div className="h-48 rounded-md overflow-hidden mb-4">
          <img src={topic.images && topic.images[0] ? topic.images[0] : 'https://via.placeholder.com/600x400?text=No+Image'} alt={topic.title} className="w-full h-full object-cover" />
        </div>
        <h3 className="text-lg font-semibold mb-2">{topic.title}</h3>
        <p className="text-sm text-gray-600">{topic.shortDescription}</p>
      </Link>
    </motion.div>
  );
}
