import React from 'react';
import { FaCalendar, FaUser, FaArrowRight } from 'react-icons/fa';
import Link from 'next/link';

interface BlogCardProps {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  category: string;
  image?: string;
  readTime?: string;
}

const BlogCard: React.FC<BlogCardProps> = ({ id, title, excerpt, date, author, category, readTime }) => {
  return (
    <Link href={`/blog/${id}`} className="block h-full"> 
      <div className="w-[85vw] sm:w-[350px] bg-background rounded-xl overflow-hidden border border-border-color shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full group cursor-pointer hover:-translate-y-1">
        {/* Decorative colored header */}
        <div className="h-40 bg-gradient-to-r from-gray-800 to-gray-900 dark:from-gray-700 dark:to-gray-800 p-6 flex flex-col justify-between relative overflow-hidden group-hover:from-gray-700 group-hover:to-gray-800 transition-colors">
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-accent/20 transition-colors"></div>
          <span className="inline-block bg-accent/20 text-accent text-xs font-bold px-3 py-1 rounded-full w-fit backdrop-blur-sm border border-accent/20 z-10">
            {category}
          </span>
        </div>

        <div className="p-6 flex flex-col flex-grow">
          <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 mb-4">
            <span className="flex items-center gap-1"><FaCalendar className="text-accent" /> {date}</span>
            <span>•</span>
            <span className="flex items-center gap-1"><FaUser className="text-accent" /> {author}</span>
          </div>

          <h3 className="text-xl font-bold mb-3 text-foreground line-clamp-2 group-hover:text-accent transition-colors">
            {title}
          </h3>
          
          <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 line-clamp-3 leading-relaxed">
            {excerpt}
          </p>

          <div className="mt-auto flex items-center justify-between border-t border-border-color pt-4">
             <span className="text-xs text-gray-500 font-medium">{readTime} read</span>
             <span className="text-accent text-sm font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
               Read More <FaArrowRight />
             </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default BlogCard;
