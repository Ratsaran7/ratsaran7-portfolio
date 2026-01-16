import React from 'react';
import Section from './Section';
import { FaDatabase, FaChartPie, FaRobot, FaBrain, FaLaptopCode, FaTasks, FaCogs } from 'react-icons/fa';

const services = [
  {
    title: 'Data Engineer',
    icon: <FaDatabase className="text-4xl text-accent mb-4" />,
    items: ['Data Pipeline', 'Warehouse'],
    description: 'Building robust data infrastructures for reliable analytics.'
  },
  {
    title: 'Data Analysis',
    icon: <FaChartPie className="text-4xl text-accent mb-4" />,
    items: ['SQL', 'Power BI', 'DAX'],
    description: 'Transforming raw data into actionable business insights.'
  },
  {
    title: 'Robotic Process Automation',
    icon: <FaRobot className="text-4xl text-accent mb-4" />,
    items: ['Power Automate', 'UIPath', 'Excel VBA', 'N8N'],
    highlight: 'On develop skill',
    highlightItems: ['N8N'],
    description: 'Automating repetitive tasks to enhance operational efficiency.'
  },
  {
    title: 'AI',
    icon: <FaBrain className="text-4xl text-accent mb-4" />,
    items: ['AI Agent', 'RAG'],
    highlight: 'On develop skill',
    description: 'Leveraging artificial intelligence for intelligent solutions.'
  },
  {
    title: 'Software Development',
    icon: <FaLaptopCode className="text-4xl text-accent mb-4" />,
    items: ['Frontend', 'SDLC'],
    description: 'Creating scalable and user-friendly software applications.'
  },
  {
    title: 'Project Management',
    icon: <FaTasks className="text-4xl text-accent mb-4" />,
    items: ['Agile', 'PMLC', 'Waterfall'],
    description: 'Leading projects to deliver value on time and within scope.'
  },
  {
    title: 'Process Improvement',
    icon: <FaCogs className="text-4xl text-accent mb-4" />,
    items: ['Lean', 'Six Sigma'],
    description: 'Optimizing workflows to minimize waste and maximize quality.'
  }
];

const ServicesSection = () => {
  return (
    <Section id="services" title="Services" subtitle="What I Can Do For You" className="bg-card-bg">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {services.map((service, index) => (
          <div 
            key={index} 
            className="group bg-background p-6 rounded-xl border border-border-color shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
          >
            <div className="flex flex-col items-start h-full">
              <div className="p-3 bg-accent/10 rounded-lg mb-4 group-hover:bg-accent/20 transition-colors">
                {service.icon}
              </div>
              
              <h3 className="text-xl font-bold mb-2 flex flex-wrap items-center gap-2 text-foreground">
                {service.title}
                {service.highlight && !service.highlightItems && (
                   <span className="text-[10px] uppercase tracking-wider font-bold bg-amber-200 text-amber-900 dark:bg-amber-800 dark:text-amber-100 px-2 py-0.5 rounded-full">
                     {service.highlight}
                   </span>
                )}
              </h3>
              
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 line-clamp-2">
                {service.description}
              </p>

              <div className="mt-auto w-full">
                <div className="flex flex-wrap gap-2">
                  {service.items.map((item) => {
                    const isHighlight = service.highlightItems?.includes(item);
                    return (
                        <span 
                            key={item} 
                            className={`px-3 py-1 text-xs font-medium rounded-full border ${
                                isHighlight 
                                ? 'bg-amber-200 border-amber-300 text-amber-900 dark:bg-amber-800 dark:border-amber-700 dark:text-amber-100 font-bold' 
                                : 'bg-secondary/50 border-secondary text-foreground'
                            }`}
                        >
                            {item}
                            {isHighlight && <span className="ml-1 text-[9px] opacity-70">(Dev)</span>}
                        </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default ServicesSection;
