import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import ProjectsSection from "@/components/ProjectsSection";
import ServicesSection from "@/components/ServicesSection";
import SkillsSection from "@/components/SkillsSection";
import ContactSection from "@/components/ContactSection";
import BlogSection from "@/components/BlogSection";


export default function Home() {
  return (
    <main className="min-h-screen relative font-sans">
      <Navbar />
      
      <Hero />

      <Section id="about" title="About Me" subtitle="Who I Am">
        {/* Placeholder content for About */}
        <div className="bg-card-bg p-8 rounded-lg border border-border-color space-y-6">
          <div className="space-y-4 text-gray-800 dark:text-gray-400 leading-relaxed text-lg">
            <p>
              <strong>Results-driven professional</strong> with expertise in business process improvement, project coordination, 
              executive support, and software development. Experienced in assisting COO/CEO through stakeholder management, 
              meeting coordination, and board-level reporting while leading digital transformation initiatives, software development lifecycle, 
              and project management lifecycle.
            </p>
            <p>
              Skilled in optimizing operations with RPA, Power BI, and automation, with proven success in project timelines, 
              KPI tracking, and ROI analysis. Adept at balancing executive assistance with project management to deliver measurable 
              business outcomes in fast-paced environments.
            </p>
            <div className="pt-4">
               <h3 className="text-xl font-bold text-foreground mb-2">Education & Leadership</h3>
               <p>
                I graduated in <strong>Control & Power Systems</strong> from the Department of Electrical Engineering at <strong>Chulalongkorn University</strong>. 
                My passion for software development was ignited during my senior project, which focused on nonlinear supervisory model predictive control 
                for HVAC systems using MATLAB. My leadership capabilities were demonstrated through my roles as President of the 
                Intania Basketball Club (IBC) and Head of Intania Group P.
               </p>
            </div>
          </div>

          {/* About Me Image Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
             {[1, 2, 3].map((i) => (
               <div key={`about-img-${i}`} className="aspect-square bg-gray-200 dark:bg-gray-800 rounded-md flex items-center justify-center relative overflow-hidden group">
                  <span className="text-gray-400 text-sm">Image {i}</span>
               </div>
             ))}
          </div>
        </div>
      </Section>

      <ServicesSection />
      
      <SkillsSection />

      <ProjectsSection />
      
      <BlogSection />

      <ContactSection />

      <footer className="py-8 text-center text-gray-500 text-sm border-t border-border-color">
        &copy; {new Date().getFullYear()} Ratsaran Thanachatworakul. All rights reserved.
      </footer>
    </main>
  );
}
