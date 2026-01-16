import React from 'react';
import Section from './Section';
import { FaPython, FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaBootstrap, FaDatabase, FaCode, FaTools, FaLaptopCode, FaWindows } from "react-icons/fa";
import { SiTailwindcss, SiMysql, SiPostgresql, SiJquery, SiExpress } from "react-icons/si";

const SkillsSection = () => {
  return (
    <Section id="skills" title="Skills" subtitle="My Expertise" className="bg-card-bg">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Programming Skills */}
            <div className="bg-background p-6 rounded-lg border border-border-color shadow-sm dark:shadow-none transition-all hover:shadow-md">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-foreground">
                    <FaCode className="text-accent" /> Programming
                </h3>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                    {[
                        { name: 'Python', icon: <FaPython size={32} /> },
                        { name: 'HTML5', icon: <FaHtml5 size={32} /> },
                        { name: 'CSS3', icon: <FaCss3Alt size={32} /> },
                        { name: 'JavaScript', icon: <FaJs size={32} /> },
                        { name: 'SQL', icon: <FaDatabase size={32} /> },
                        { name: 'MATLAB', icon: <FaCode size={32} /> },
                        { name: 'Office365', icon: <FaWindows size={32} /> },
                    ].map((skill) => (
                        <div key={skill.name} className="flex flex-col items-center gap-3 p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition-colors group">
                            <span className="text-gray-600 dark:text-gray-400 group-hover:text-accent transition-colors">{skill.icon}</span>
                            <span className="text-sm font-medium text-gray-900 dark:text-gray-300 group-hover:text-accent transition-colors">{skill.name}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Web Technologies */}
            <div className="bg-background p-6 rounded-lg border border-border-color shadow-sm dark:shadow-none transition-all hover:shadow-md">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-foreground">
                    <FaLaptopCode className="text-accent" /> Web Tech
                </h3>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                     {[
                        { name: 'ReactJS', icon: <FaReact size={32} /> },
                        { name: 'jQuery', icon: <SiJquery size={32} /> },
                        { name: 'Bootstrap', icon: <FaBootstrap size={32} /> },
                        { name: 'Tailwind', icon: <SiTailwindcss size={32} /> },
                        { name: 'Node.js', icon: <FaNodeJs size={32} /> },
                        { name: 'Express', icon: <SiExpress size={32} /> },
                        { name: 'MySQL', icon: <SiMysql size={32} /> },
                        { name: 'PostgreSQL', icon: <SiPostgresql size={32} /> },
                    ].map((skill) => (
                        <div key={skill.name} className="flex flex-col items-center gap-3 p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition-colors group">
                             <span className="text-gray-600 dark:text-gray-400 group-hover:text-accent transition-colors">{skill.icon}</span>
                             <span className="text-sm font-medium text-gray-900 dark:text-gray-300 group-hover:text-accent transition-colors">{skill.name}</span>
                        </div>
                    ))}
                </div>
            </div>

             {/* Tools & Soft Skills */}
            <div className="bg-background p-6 rounded-lg border border-border-color shadow-sm dark:shadow-none md:col-span-2">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <FaTools className="text-accent" /> Tools & Soft Skills
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                         <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Tools</h4>
                         <div className="flex flex-wrap gap-2">
                            {['Github', 'DOM', 'CRUD Operations', 'HTTP Requests', 'Responsive Design', 'SDLC'].map((item) => (
                                <span key={item} className="text-gray-700 dark:text-gray-300 text-base flex items-center gap-1.5">
                                    <span className="w-2 h-2 bg-accent rounded-full"></span> {item}
                                </span>
                            ))}
                         </div>
                    </div>
                    <div>
                         <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Soft Skills</h4>
                         <div className="flex flex-wrap gap-2">
                            {['Problem-Solving', 'Responsibility', 'Teamwork', 'Patient', 'Continuous Learning', 'Leadership'].map((item) => (
                                <span key={item} className="text-gray-700 dark:text-gray-300 text-base flex items-center gap-1.5">
                                    <span className="w-2 h-2 bg-accent rounded-full"></span> {item}
                                </span>
                            ))}
                         </div>
                    </div>
                </div>
            </div>
             
             {/* Languages */}
            <div className="bg-background p-6 rounded-lg border border-border-color shadow-sm dark:shadow-none md:col-span-2 flex flex-col md:flex-row justify-between items-center gap-4">
                 <div className="flex items-center gap-2">
                    <span className="font-bold text-lg">Languages:</span>
                    <span className="text-gray-600 dark:text-gray-400">Thai (Native)</span>
                    <span className="text-gray-300">|</span>
                    <span className="text-gray-600 dark:text-gray-400">English (Avance, TOEIC: 805)</span>
                 </div>
            </div>
        </div>
      </Section>
  );
};

export default SkillsSection;
