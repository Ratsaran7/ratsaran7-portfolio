'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { FaArrowRight } from 'react-icons/fa';

interface ProjectCardProps {
  id: string | number;
  title: string;
  description: string;
  imageUrl?: string; // Optional for now, can use placeholders or colors
  category?: string;
}

const ProjectCard = ({ title, description, imageUrl, category }: ProjectCardProps) => {
  return (
    <div className="block">
      <motion.div
        className="w-[300px] md:w-[350px] lg:w-[400px] h-[450px] bg-card-bg rounded-xl overflow-hidden shadow-lg border border-border-color flex-shrink-0 cursor-pointer group relative"
      >
        {/* Image Area */}
        <div className="h-1/2 bg-gray-200 dark:bg-gray-800 relative overflow-hidden">
             {imageUrl ? (
                <Image 
                  src={imageUrl} 
                  alt={title} 
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  unoptimized // Allow external/local images without config changes for now
                />
             ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                    Use Image Here
                </div>
             )}
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-300" />
            {category && (
                <div className="absolute top-4 left-4 bg-accent text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                    {category}
                </div>
            )}
        </div>

        {/* Content Area */}
        <div className="h-1/2 p-6 flex flex-col justify-between bg-white dark:bg-[#1a1a1a]">
          <div>
            <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-accent transition-colors line-clamp-1">{title}</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed line-clamp-4">
              {description}
            </p>
          </div>
          
          <div className="flex items-center text-accent font-semibold text-sm gap-2 mt-4 group-hover:gap-3 transition-all">
            Read More <FaArrowRight />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProjectCard;
