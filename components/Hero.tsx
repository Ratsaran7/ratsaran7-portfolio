import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="min-h-[calc(100vh-80px)] flex items-center justify-center px-6 relative overflow-hidden">
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Column: Text */}
        <div className="space-y-6 text-center md:text-left order-2 md:order-1">
          <h2 className="text-accent font-bold tracking-widest text-base md:text-lg animate-fade-in-up">
            DIGITAL TRANSFORMATION
          </h2>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-foreground animate-fade-in-up delay-100">
            Hi, I&apos;m <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-blue-500">
              Ratsaran
            </span>
          </h1>
          <p className="text-gray-400 text-base md:text-lg max-w-lg mx-auto md:mx-0 animate-fade-in-up delay-200">
            Driving business efficiency through automation, data analytics, and strategic project management.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center md:justify-start animate-fade-in-up delay-300">
            <a
              href="#projects"
              className="px-8 py-3 bg-accent text-white dark:text-black font-bold rounded-sm hover:bg-accent/90 transition-all hover:scale-105 shadow-lg shadow-accent/25 text-center"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-8 py-3 border border-gray-700 text-foreground font-bold rounded-sm hover:border-accent hover:text-accent transition-all hover:scale-105 text-center"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Right Column: Image */}
        <div className="relative flex justify-center order-1 md:order-2 animate-fade-in-up delay-200">
          <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
            {/* Hexagon Border Effect */}
            <div className="absolute inset-0 z-0">
              <svg viewBox="0 0 200 200" className="w-full h-full text-accent drop-shadow-[0_0_15px_rgba(74,222,128,0.3)]">
                <path
                  d="M100 5 L185 50 L185 150 L100 195 L15 150 L15 50 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  className="drop-shadow-sm"
                />
                {/* Interactive decorative circles */}
                <circle cx="15" cy="50" r="3" fill="currentColor" />
                <circle cx="185" cy="150" r="3" fill="currentColor" />
              </svg>
            </div>

            {/* Image Mask (Hexagon) */}
            <div className="absolute inset-[10px] z-10 clip-path-hexagon bg-gray-100 dark:bg-gray-800 transition-colors">
                <Image
                    src="/ratsaran.png"
                    alt="Ratsaran Thanachatworakul"
                    fill
                    className="object-cover"
                    priority
                />
                {/* Fallback color if no image */}
                 <div className="w-full h-full bg-linear-to-b from-gray-100 to-gray-300 dark:from-gray-700 dark:to-gray-900 flex items-center justify-center text-gray-500 transition-colors -z-10 absolute top-0 left-0">
                    <span className="text-sm">Image here</span>
                </div>
            </div>
          </div>
        </div>
      </div>
      
       {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-linear-to-l from-gray-50/50 dark:from-gray-900/50 to-transparent -z-10 transition-colors" />
    </section>
  );
}
