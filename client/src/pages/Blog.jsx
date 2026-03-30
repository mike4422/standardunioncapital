// client/src/pages/Blog.jsx
import React, { useState } from 'react';
import { Calendar, Clock, ArrowRight, Search, Award } from 'lucide-react';

export default function Blog() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Savings', 'Investing', 'Loans', 'Technology', 'Tips & Guides'];

  const posts = [
    {
      id: 1,
      title: "How to Maximize Your Savings in 2026",
      excerpt: "Discover proven strategies to earn higher returns with our high-yield savings accounts and smart automation tools.",
      date: "March 20, 2026",
      readTime: "6 min",
      category: "Savings",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 2,
      title: "The Ultimate Guide to Choosing the Right Investment Fund",
      excerpt: "From equity to sustainable funds — we break down which options are best for different risk levels and goals.",
      date: "March 18, 2026",
      readTime: "8 min",
      category: "Investing",
      image: "https://images.unsplash.com/photo-1616348436168-3b9f5c7c3a5d?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 3,
      title: "Understanding Mortgage Rates: What You Need to Know Before Buying a Home",
      excerpt: "Current rates, how credit scores affect your loan, and tips to secure the best mortgage deal.",
      date: "March 15, 2026",
      readTime: "5 min",
      category: "Loans",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 4,
      title: "Why Mobile Banking is the Future of Personal Finance",
      excerpt: "How our app’s latest features are making banking faster, safer, and more convenient than ever.",
      date: "March 12, 2026",
      readTime: "4 min",
      category: "Technology",
      image: "https://images.unsplash.com/photo-1616348436168-3b9f5c7c3a5d?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 5,
      title: "5 Smart Ways to Build an Emergency Fund",
      excerpt: "Practical tips to save faster and protect yourself from unexpected expenses.",
      date: "March 10, 2026",
      readTime: "7 min",
      category: "Tips & Guides",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=800&auto=format&fit=crop",
    },
  ];

  const filteredPosts = posts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-light">
      {/* HERO BANNER */}
      <section className="relative h-[65vh] min-h-[480px] flex items-center overflow-hidden bg-[#22303B]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=2000&auto=format&fit=crop')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#22303B]/85 via-[#22303B]/70 to-primary/40" />

        <div className="relative max-w-6xl mx-auto px-4 lg:px-8 z-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-5 py-2 bg-white/20 backdrop-blur-md text-white text-sm font-semibold rounded-3xl mb-6">
              <Award className="w-4 h-4" />
              STANDARD UNION CAPITAL BLOG
            </span>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-white">
              Insights, tips, and the latest in finance
            </h1>
            <p className="mt-6 text-xl text-white/90">
              Expert advice to help you save smarter, invest better, and achieve your financial goals.
            </p>
          </div>
        </div>
      </section>

      {/* BLOG CONTENT */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          {/* Search + Categories */}
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between mb-12">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-dark/40 w-5 h-5" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-6 py-4 bg-gray-100 rounded-3xl focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-3xl text-sm font-medium transition-all ${
                    activeCategory === cat
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-dark/70 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <div
                key={post.id}
                className="group bg-white border border-gray-100 rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between text-xs text-dark/60 mb-3">
                    <span>{post.date}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-dark group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-dark/70 line-clamp-3">{post.excerpt}</p>
                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-xs font-medium bg-gray-100 px-3 py-1 rounded-full text-dark/70">
                      {post.category}
                    </span>
                    <a href="#" className="text-primary font-medium flex items-center gap-1 text-sm">
                      Read more <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More */}
          <div className="mt-12 text-center">
            <button className="btn-primary px-8 py-4 text-lg">
              Load More Articles
            </button>
          </div>
        </div>
      </section>

      {/* NEWSLETTER CTA */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-6xl mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl font-bold">Stay ahead with our latest insights</h2>
          <p className="mt-3 text-white/80 max-w-md mx-auto">
            Subscribe to our newsletter for weekly financial tips and market updates.
          </p>
          <div className="mt-8 max-w-md mx-auto">
            <div className="flex">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-6 py-4 rounded-l-3xl focus:outline-none text-dark"
              />
              <button className="bg-white text-primary px-8 rounded-r-3xl font-semibold hover:brightness-95 transition">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}