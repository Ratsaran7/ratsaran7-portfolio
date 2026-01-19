'use client';

import React, { useRef } from 'react';
import Section from './Section';
import BlogCard from './BlogCard';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { blogs } from '@/data/blogs';

const BlogSection = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      // Dynamically measure the first card width + gap
      const firstCard = scrollContainerRef.current.firstElementChild as HTMLElement;
      const scrollAmount = firstCard ? firstCard.clientWidth + 24 : 350 + 24;

      const currentScroll = scrollContainerRef.current.scrollLeft;
      const targetScroll = direction === 'left' ? currentScroll - scrollAmount : currentScroll + scrollAmount;

      scrollContainerRef.current.scrollTo({
        left: targetScroll,
        behavior: 'smooth'
      });
    }
  };

  return (
    <Section id="blog" title="Blog" subtitle="Tech Insights & Thoughts" className="bg-card-bg">
      {/* Desktop View: Horizontal Carousel */}
      <div className="relative group hidden md:block">
        {/* Navigation Buttons */}
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-10 h-10 bg-background border border-border-color rounded-full shadow-lg flex items-center justify-center text-foreground hover:bg-accent hover:text-white transition-all opacity-0 group-hover:opacity-100 disabled:opacity-0"
          aria-label="Scroll left"
        >
          <FaChevronLeft />
        </button>

        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-10 h-10 bg-background border border-border-color rounded-full shadow-lg flex items-center justify-center text-foreground hover:bg-accent hover:text-white transition-all opacity-0 group-hover:opacity-100 disabled:opacity-0"
          aria-label="Scroll right"
        >
          <FaChevronRight />
        </button>

        {/* Scrollable Container */}
        <div
          ref={scrollContainerRef}
          className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory scrollbar-hide px-4 md:px-0"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {blogs.map((blog) => (
            <div key={blog.id} className="snap-center shrink-0 w-[350px]">
              <BlogCard {...blog} />
            </div>
          ))}
        </div>
      </div>

      {/* Mobile View: Vertical Stack */}
      <div className="flex flex-col gap-6 md:hidden px-4">
        {blogs.map((blog) => (
          <div key={blog.id} className="w-full">
            <BlogCard {...blog} />
          </div>
        ))}
      </div>
    </Section>
  );
};

export default BlogSection;
