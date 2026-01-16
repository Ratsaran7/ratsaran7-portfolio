import { getBlogById, blogs } from '@/data/blogs';
import Navbar from '@/components/Navbar';
import { FaUser, FaCalendar, FaClock, FaArrowLeft, FaTag } from 'react-icons/fa';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return blogs.map((blog) => ({
    id: blog.id,
  }));
}

export default function BlogPage({ params }: { params: { id: string } }) {
  const blog = getBlogById(params.id);

  if (!blog) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background font-sans">
      <Navbar />
      
      {/* Hero Header */}
      <div className="relative pt-32 pb-20 bg-card-bg border-b border-border-color">
         <div className="container mx-auto px-4 max-w-4xl">
            <Link href="/#blog" className="inline-flex items-center gap-2 text-gray-500 hover:text-accent transition-colors mb-8 font-medium">
                <FaArrowLeft /> Back to Blog
            </Link>

            <div className="flex items-center gap-2 mb-6">
                 <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-bold border border-accent/20">
                    <FaTag className="text-xs" /> {blog.category}
                 </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
                {blog.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-gray-500 dark:text-gray-400 text-sm md:text-base">
                <span className="flex items-center gap-2">
                    <FaUser className="text-accent" /> {blog.author}
                </span>
                <span className="flex items-center gap-2">
                    <FaCalendar className="text-accent" /> {blog.date}
                </span>
                <span className="flex items-center gap-2">
                    <FaClock className="text-accent" /> {blog.readTime} read
                </span>
            </div>
         </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-16 max-w-3xl">
         <article className="prose prose-lg dark:prose-invert max-w-none prose-headings:text-foreground prose-p:text-gray-600 dark:prose-p:text-gray-300 prose-a:text-accent hover:prose-a:text-accent/80 prose-strong:text-foreground prose-ul:text-gray-600 dark:prose-ul:text-gray-300">
            <div dangerouslySetInnerHTML={{ __html: blog.content }} />
         </article>
            
         {/* Footer / CTA */}
         <div className="mt-16 pt-8 border-t border-border-color">
            <h3 className="text-xl font-bold mb-4">Enjoyed this article?</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
                Feel free to reach out to me via <Link href="/#contact" className="text-accent font-bold hover:underline">Contact</Link> section to discuss more about {blog.category}.
            </p>
         </div>
      </div>
    </main>
  );
}
