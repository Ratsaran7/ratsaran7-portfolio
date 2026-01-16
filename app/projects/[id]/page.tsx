import Link from 'next/link';
import { FaArrowLeft, FaGithub, FaExternalLinkAlt, FaCalendarAlt, FaCode, FaLayerGroup } from 'react-icons/fa';
import { projects } from '@/data/projects';

import { redirect } from 'next/navigation';

export default async function ProjectDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = projects.find((p) => p.id === Number(id));

  if (!project) {
    redirect('/#projects');
  }

  return (
    <main className="min-h-screen bg-background text-foreground pb-20">
      {/* Navbar Placeholder / Back Button */}
      <nav className="container mx-auto px-4 py-6">
         <Link href="/#projects" className="inline-flex items-center gap-2 text-gray-500 hover:text-accent transition-colors font-medium">
           <FaArrowLeft /> Back to Project Gallery
         </Link>
      </nav>

      {/* Hero Header */}
      <header className="container mx-auto px-4 mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-border-color">
            <div className="space-y-4">
                <span className="inline-block bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-bold tracking-wide uppercase">
                    {project.category}
                </span>
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">{project.title}</h1>
                <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl">
                    {project.description}
                </p>
            </div>
            
            <div className="flex gap-4">
                {project.liveUrl !== '#' && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" 
                       className="flex items-center gap-2 px-6 py-3 bg-accent text-white dark:text-black font-bold rounded-lg hover:brightness-110 transition-all shadow-md hover:shadow-lg">
                        <FaExternalLinkAlt /> Live Demo
                    </a>
                )}
                {project.repoUrl !== '#' && (
                    <a href={project.repoUrl} target="_blank" rel="noopener noreferrer"
                       className="flex items-center gap-2 px-6 py-3 bg-gray-200 dark:bg-gray-800 text-foreground font-bold rounded-lg hover:bg-gray-300 dark:hover:bg-gray-700 transition-all">
                        <FaGithub /> Source Code
                    </a>
                )}
            </div>
        </div>
      </header>

      <div className="container mx-auto px-4">
         {/* Featured Image */}
         <div className="w-full aspect-video md:aspect-[21/9] bg-gray-200 dark:bg-gray-800 rounded-xl overflow-hidden mb-12 shadow-inner relative group">
             {/* Use next/image in real implementation */}
             <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-medium text-lg">
                 {/* Placeholder Content */}
                 <span className="group-hover:scale-105 transition-transform duration-500">
                    Project Cover Image: {project.title}
                 </span>
             </div>
         </div>

         <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Main Content (Left Column) */}
            <div className="lg:col-span-2 space-y-12">
                {/* Overview */}
                <section>
                    <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                        <span className="w-1 h-8 bg-accent rounded-full"></span> Project Overview
                    </h2>
                    <div className="prose dark:prose-invert max-w-none text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                        <div dangerouslySetInnerHTML={{ __html: project.fullContent || '' }} />
                    </div>
                </section>

                {/* Key Features */}
                <section className="bg-card-bg p-8 rounded-2xl border border-border-color">
                    <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                       <FaLayerGroup className="text-accent" /> Key Features
                    </h2>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {project.features.map((feature, i) => (
                            <li key={i} className="flex items-start gap-3">
                                <span className="mt-1.5 w-2 h-2 bg-accent rounded-full flex-shrink-0"></span>
                                <span className="text-gray-700 dark:text-gray-200">{feature}</span>
                            </li>
                        ))}
                    </ul>
                </section>
                
                {/* Gallery Placeholder */}
                <section>
                    <h2 className="text-2xl font-bold mb-6">Gallery</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[1, 2].map((i) => (
                             <div key={i} className="aspect-video bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center text-gray-400">
                                 Screenshot {i}
                             </div>
                        ))}
                    </div>
                </section>
            </div>

            {/* Sidebar (Right Column) */}
            <aside className="space-y-8">
                {/* Project Info Card */}
                <div className="bg-card-bg p-6 rounded-2xl border border-border-color shadow-sm sticky top-24">
                    <h3 className="text-xl font-bold mb-6 border-b border-border-color pb-4">Project Details</h3>
                    
                    <div className="space-y-6">
                        <div>
                            <span className="flex items-center gap-2 text-gray-500 font-medium mb-1">
                                <FaCalendarAlt className="text-accent" /> Timeline
                            </span>
                            <p className="text-lg font-semibold">{project.date}</p>
                        </div>
                        
                        <div>
                            <span className="flex items-center gap-2 text-gray-500 font-medium mb-2">
                                <FaLayerGroup className="text-accent" /> Tech Stack
                            </span>
                            <div className="flex flex-wrap gap-2">
                                {project.techStack.map((tech) => (
                                    <span key={tech} className="px-3 py-1 bg-background border border-border-color rounded-md text-sm font-medium">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div>
                            <span className="flex items-center gap-2 text-gray-500 font-medium mb-2">
                                <FaCode className="text-accent" /> Role
                            </span>
                            <p className="text-lg font-semibold">Lead Developer</p>
                        </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-border-color">
                         <Link href={`/projects/${(project.id % projects.length) + 1}`} className="w-full block text-center py-3 rounded-lg bg-gray-200 dark:bg-gray-800 hover:bg-accent hover:text-white transition-all font-bold">
                            Next Project &rarr;
                         </Link>
                    </div>
                </div>
            </aside>

         </div>
      </div>
    </main>
  );
}
