'use client';

import { useState } from 'react';
import ArticlesCard from '@/components/articles/ArticlesCard';
import { FiBook } from 'react-icons/fi';

// Sample article data
const articles = [
  {
    id: '1',
    title: 'The Ultimate Guide to Yala Safari: Everything You Need to Know',
    content: 'Discover the wonders of Yala National Park, home to the highest density of leopards in the world. Learn about the best times to visit, what to expect, and how to make the most of your safari adventure.',
    image: '/assets/images/about1.jpg',
    category: 'Animals',
    author: 'Sarah Johnson',
    createdDate: '2026-02-15',
    readingTime: 8,
  },
  {
    id: '2',
    title: 'Wildlife Photography Tips for Your Yala Adventure',
    content: 'Capture stunning photos of leopards, elephants, and exotic birds. Our expert photographers share their top tips for getting the perfect wildlife shot during your safari tour.',
    image: '/assets/images/about2.jpg',
    category: 'Animals',
    author: 'Michael Chen',
    createdDate: '2026-02-20',
    readingTime: 6,
  },
  {
    id: '3',
    title: 'Best Time to Visit Yala National Park',
    content: 'Planning your trip? Learn about the seasonal variations, weather patterns, and wildlife activity throughout the year to choose the perfect time for your Yala safari experience.',
    image: '/assets/images/about3.jpg',
    category: 'Safari Guide',
    author: 'Emma Wilson',
    createdDate: '2026-02-10',
    readingTime: 5,
  },
  {
    id: '4',
    title: 'Leopard Spotting: A Comprehensive Guide',
    content: 'Yala is famous for its leopard population. Discover the secrets to spotting these magnificent creatures, their behavior patterns, and the best locations within the park.',
    image: '/assets/images/about4.jpg',
    category: 'Wildlife',
    author: 'David Perera',
    createdDate: '2026-01-28',
    readingTime: 7,
  },
  {
    id: '5',
    title: 'Sri Lankan Cuisine: What to Eat During Your Safari',
    content: 'Explore the delicious local cuisine you\'ll encounter on your safari journey. From traditional rice and curry to fresh tropical fruits, discover the flavors of Sri Lanka.',
    image: '/assets/images/cover_img_01.jpg',
    category: 'Culture',
    author: 'Priya Fernando',
    createdDate: '2026-02-25',
    readingTime: 4,
  },
  {
    id: '6',
    title: 'Preparing for Your First Safari: Essential Checklist',
    content: 'First time on safari? Don\'t worry! We\'ve compiled a complete checklist of everything you need to pack, what to wear, and important tips for a comfortable and memorable experience.',
    image: '/assets/images/about5.jpg',
    category: 'Safari Guide',
    author: 'James Anderson',
    createdDate: '2026-03-01',
    readingTime: 6,
  },
  {
    id: '7',
    title: 'Bird Watching in Yala: A Paradise for Ornithologists',
    content: 'With over 200 bird species, Yala is a bird watcher\'s dream. Learn about the endemic and migratory birds you can spot and the best locations for bird watching.',
    image: '/assets/images/about1.jpg',
    category: 'Wildlife',
    author: 'Rachel Green',
    createdDate: '2026-02-18',
    readingTime: 5,
  },
  {
    id: '8',
    title: 'Conservation Efforts in Yala National Park',
    content: 'Understand the importance of wildlife conservation and the ongoing efforts to protect Yala\'s ecosystem. Learn how your visit contributes to these vital initiatives.',
    image: '/assets/images/about2.jpg',
    category: 'Culture',
    author: 'Dr. Anil Kumar',
    createdDate: '2026-01-22',
    readingTime: 9,
  },
  {
    id: '9',
    title: 'Capturing the Golden Hour: Photography Magic',
    content: 'The golden hour offers magical lighting for photography. Discover how to make the most of early morning and late afternoon light for breathtaking safari photos.',
    image: '/assets/images/about3.jpg',
    category: 'Safari Guide',
    author: 'Lisa Martinez',
    createdDate: '2026-02-12',
    readingTime: 5,
  },
];

const categories = ['All', 'Wildlife', 'Animals', 'Safari Guide', 'Culture'];

export default function ArticlesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredArticles = selectedCategory === 'All' 
    ? articles 
    : articles.filter(article => article.category === selectedCategory);

  return (
    <div className="min-h-screen pt-20 md:pt-28 bg-gray-50">
      {/* Simple Title */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center">Read Articles</h1>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Category Filter Buttons */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 shadow-sm
                  ${
                    selectedCategory === category
                      ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200 scale-105'
                      : 'bg-white text-gray-700 hover:bg-gray-50 hover:shadow-md border border-gray-200'
                  }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => (
            <ArticlesCard key={article.id} {...article} />
          ))}
        </div>

        {/* Empty State */}
        {filteredArticles.length === 0 && (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
              <FiBook className="text-gray-400" size={32} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No articles found
            </h3>
            <p className="text-gray-600">
              Try selecting a different category
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
