'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import Link from 'next/link';

import { projects } from '@/data/projects';

import { useRouter } from 'next/navigation';

const ProjectsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const router = useRouter();

  // Helper to calculate distance considering infinite loop
  const getProjectConfig = (index: number) => {
    const total = projects.length;
    // Calculate distance: result is between -floor(total/2) and floor(total/2)
    // Positive means "right", negative means "left"
    let diff = (index - activeIndex) % total;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    
    return diff;
  };

  const nextProject = () => {
    setActiveIndex((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const handleCardClick = (index: number, isActive: boolean, projectId: number) => {
    if (isActive) {
      router.push(`/projects/${projectId}`);
    } else {
      setActiveIndex(index);
    }
  };

  return (
    <section className="relative w-full py-20 overflow-hidden" id="projects">
        <div className="container mx-auto px-4 mb-12 text-center">
             <span className="text-accent text-sm font-bold tracking-widest uppercase mb-2 block">Recent Work</span>
             <h2 className="text-3xl md:text-4xl font-bold text-foreground">Experience Projects</h2>
             <div className="w-16 h-1 bg-accent mt-4 mx-auto rounded-full" />
        </div>

      {/* Carousel Container */}
      <div className="relative h-[600px] w-full flex items-center justify-center">
        {projects.map((project, index) => {
            const position = getProjectConfig(index);
            const isActive = position === 0;
            
            // Only render items within visible range (-2 to +2)
            if (Math.abs(position) > 2) return null;

            return (
                <motion.div
                    key={project.id}
                    className="absolute cursor-pointer"
                    initial={false}
                    animate={{
                        x: `${position * 60}%`, // Gap between cards
                        scale: 1 - Math.abs(position) * 0.15, // Scale down further cards
                        zIndex: 10 - Math.abs(position), // Lower z-index for further cards
                        opacity: 1 - Math.abs(position) * 0.2,
                        filter: isActive ? 'blur(0px)' : 'blur(2px)',
                    }}
                    transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30
                    }}
                    onClick={() => handleCardClick(index, isActive, project.id)}
                    style={{
                        width: '400px', // Fixed width base
                        maxWidth: '80vw',
                    }}
                >
                     {/* Pass simplified prop to disable internal hover effects if needed */}
                     <div className={`pointer-events-none transition-all duration-300 ${isActive ? 'shadow-2xl ring-2 ring-accent/50' : ''}`}>
                        <ProjectCard {...project} />
                     </div>
                </motion.div>
            );
        })}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-6 -mt-10 relative z-50">
        <button 
            onClick={(e) => { e.stopPropagation(); prevProject(); }}
            className="p-4 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-accent hover:text-white transition-colors shadow-lg"
            aria-label="Previous Project"
        >
            <FaArrowLeft className="text-xl" />
        </button>

        <Link
            href={`/projects/${projects[activeIndex].id}`}
            className="px-8 py-3 bg-accent text-white dark:text-black font-bold rounded-full shadow-lg hover:scale-105 transition-transform flex items-center gap-2"
        >
            View Project
        </Link>
        
        <button 
            onClick={(e) => { e.stopPropagation(); nextProject(); }}
            className="p-4 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-accent hover:text-white transition-colors shadow-lg"
            aria-label="Next Project"
        >
            <FaArrowRight className="text-xl" />
        </button>
      </div>
    </section>
  );
};

export default ProjectsSection;
