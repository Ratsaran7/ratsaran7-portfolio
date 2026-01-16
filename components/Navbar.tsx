"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";

const navLinks = [
  { name: "HOME", href: "home" },
  { name: "ABOUT", href: "about" },
  { name: "SERVICES", href: "services" },
  { name: "PROJECTS", href: "projects" },
  { name: "BLOG", href: "blog" },
  { name: "CONTACT", href: "contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.getElementById(href);
    if (element) {
        const offset = 80; // Navbar height
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
      
        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-background/90 backdrop-blur-sm border-b border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        {/* Logo */}
        <a href="#home" onClick={(e) => handleScroll(e, "home")} className="flex items-center gap-2 group cursor-pointer">
          <div className="w-10 h-10 bg-accent rounded-sm flex items-center justify-center text-black font-bold text-xl skew-x-[-10deg] group-hover:scale-105 transition-transform duration-300">
            <span className="skew-x-[10deg]">RT</span>
          </div>
          <span className="text-xl font-bold tracking-wide">RATSARAN THANACHATWORAKUL</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={`#${link.href}`}
              onClick={(e) => handleScroll(e, link.href)}
              className="text-sm font-medium tracking-wide text-gray-400 hover:text-accent transition-colors duration-200 cursor-pointer"
            >
              {link.name}
            </a>
          ))}
          
          {/* Theme Toggle Button */}
          {mounted && (
            <button
              onClick={() => {

                if (document.startViewTransition) {
   
                  document.startViewTransition(() => {
                    setTheme(theme === "dark" ? "light" : "dark");
                  });
                } else {
                  setTheme(theme === "dark" ? "light" : "dark");
                }
              }}
              className="p-2 rounded-full text-gray-400 hover:text-accent hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              aria-label="Toggle Theme"
            >
              {theme === "dark" ? (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
                </svg>
              )}
            </button>
          )}
        </div>

        {/* Mobile Hamburger */}
        <div className="flex md:hidden items-center gap-4">
           {/* Mobile Theme Toggle */}
           {mounted && (
            <button
              onClick={() => {

                if (document.startViewTransition) {
   
                  document.startViewTransition(() => {
                    setTheme(theme === "dark" ? "light" : "dark");
                  });
                } else {
                  setTheme(theme === "dark" ? "light" : "dark");
                }
              }}
              className="p-2 mr-2 text-gray-400 hover:text-accent transition-colors"
            >
              {theme === "dark" ? (
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
                </svg>
              ) : (
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
                </svg>
              )}
            </button>
          )}
          
          <button
            className="p-2 text-gray-400 hover:text-accent transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`h-0.5 bg-current transition-all ${isOpen ? "rotate-45 translate-y-2.5" : ""}`} />
              <span className={`h-0.5 bg-current transition-all ${isOpen ? "opacity-0" : ""}`} />
              <span className={`h-0.5 bg-current transition-all ${isOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-background border-t border-white/5">
          <div className="flex flex-col p-4 gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={`#${link.href}`}
                onClick={(e) => handleScroll(e, link.href)}
                className="text-gray-400 hover:text-accent font-medium p-2 block cursor-pointer"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
