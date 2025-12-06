import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUp, Calendar } from 'lucide-react';

const Blog: React.FC = () => {
  const { posts } = useAppContext();
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');

  const sortedPosts = [...posts].sort((a, b) => {
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
  });

  const toggleSort = () => {
    setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc');
  };

  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div className="text-center md:text-left w-full md:w-auto">
            <h1 className="text-4xl font-serif font-bold text-gray-900 dark:text-white mb-4">Latest Insights</h1>
            <p className="text-gray-600 dark:text-gray-300">News, updates, and stories from the NDICA community.</p>
          </div>

          <button 
            onClick={toggleSort}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors self-center md:self-end"
          >
            <Calendar size={16} />
            <span>{sortOrder === 'desc' ? 'Newest First' : 'Oldest First'}</span>
            {sortOrder === 'desc' ? <ArrowDown size={16} /> : <ArrowUp size={16} />}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedPosts.map((post) => (
            <article key={post.id} className="flex flex-col group h-full">
              <div className="relative overflow-hidden rounded-xl mb-4 h-60">
                 <img 
                   src={post.imageUrl} 
                   alt={post.title} 
                   className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" 
                 />
                 <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 rounded text-xs font-bold uppercase tracking-wider text-ndica-green">
                   News
                 </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400 mb-3">
                  <span>{post.date}</span>
                  <span className="w-1 h-1 bg-gray-300 dark:bg-gray-600 rounded-full"></span>
                  <span>{post.author}</span>
                </div>
                <h2 className="text-xl font-serif font-bold text-gray-900 dark:text-white mb-3 group-hover:text-ndica-green transition-colors">
                  <Link to="#">{post.title}</Link>
                </h2>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
              </div>
              <Link to="#" className="inline-flex text-ndica-red font-bold text-sm uppercase tracking-wide hover:underline mt-auto">
                Read Article
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;