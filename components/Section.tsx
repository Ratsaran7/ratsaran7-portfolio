export default function Section({
  id,
  title,
  subtitle,
  children,
  className = "",
}: {
  id: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`min-h-screen flex flex-col justify-center py-20 px-6 ${className}`}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          {subtitle && <span className="text-accent text-sm font-bold tracking-widest uppercase mb-2 block">{subtitle}</span>}
          <h2 className="text-3xl md:text-4xl font-bold">{title}</h2>
          <div className="w-16 h-1 bg-accent mt-4 mx-auto rounded-full" />
        </div>
        {children}
      </div>
    </section>
  );
}
