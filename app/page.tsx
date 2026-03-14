import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-100">
      
      {/* 1. STICKY NAVIGATION */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 py-4 px-6 md:px-12">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <span className="font-bold text-lg tracking-tighter text-blue-600">EN.DEV</span>
          <div className="flex items-center gap-6 text-sm font-medium text-slate-600">
            <div className="hidden md:flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold">Available for Projects</span>
            </div>
            <a href="#experience" className="hover:text-blue-600 transition-colors">Experience</a>
            <a href="#projects" className="hover:text-blue-600 transition-colors">Work</a>
            <a href="mailto:evansnjoroge4t4@gmail.com" className="bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition-all shadow-sm active:scale-95">Contact</a>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto p-8 md:p-16">
        
        {/* 2. HERO SECTION WITH PROFESSIONAL PHOTO */}
        <header className="mb-20 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
            
            {/* The Circle Profile Image */}
            <div className="relative flex-shrink-0 w-24 h-24 md:w-32 md:h-32 mx-auto md:mx-0">
              <Image 
                src="/profile.png" 
                alt="Evans Njoroge Professional Headshot"
                width={128}
                height={128}
                priority
                className="rounded-full object-cover w-full h-full border-4 border-white shadow-lg ring-1 ring-slate-200"
              />
              <span className="absolute bottom-1 right-1 block h-4 w-4 rounded-full ring-2 ring-white bg-green-500 shadow" title="Evans is active"></span>
            </div>

            {/* The Hero Text and Links */}
<div className="flex-1">
  <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-4 text-center md:text-left">
    Evans Njoroge
  </h1>
  <p className="text-xl md:text-2xl text-slate-600 max-w-2xl leading-relaxed text-center md:text-left">
    IT Support Specialist & Software Developer. I build secure, scalable infrastructure and user-centric applications.
  </p>
  
  <div className="mt-8 flex flex-wrap gap-6 font-medium justify-center md:justify-start items-center">
    <a 
      href="https://linkedin.com/in/evans-njoroge-it" 
      target="_blank" 
      rel="noopener noreferrer" 
      className="flex items-center gap-2 text-blue-600 hover:text-blue-700 underline decoration-2 underline-offset-8 transition-all"
    >
      LinkedIn
    </a>
    <a 
      href="https://github.com/evans-njoroge-it" 
      target="_blank" 
      rel="noopener noreferrer" 
      className="flex items-center gap-2 text-slate-600 hover:text-slate-900 underline decoration-2 underline-offset-8 font-mono transition-all"
    >
      GitHub
    </a>
    
    {/* NEW RESUME DOWNLOAD BUTTON */}
                <a 
                  href="/Evans_Njoroge_Software_Developer_Resume.pdf" 
                  download="Evans_Njoroge_Software_Developer_Resume.pdf"
                  className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition-all shadow-md active:scale-95 text-sm flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download CV
                </a>
              </div>
            </div>
          </div>
        </header>

        {/* 3. SKILLS GRID */}
        <section className="mb-20">
          <h2 className="text-xs uppercase tracking-[0.3em] font-bold text-slate-400 mb-8">Technical Toolkit</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="p-4 rounded-2xl hover:bg-white hover:shadow-sm transition-all border border-transparent hover:border-slate-100">
              <h3 className="font-bold text-slate-900 mb-3 text-lg">Development</h3>
              <ul className="text-slate-600 space-y-2 text-sm md:text-base">
                <li>Python & C#</li>
                <li>Next.js / TypeScript</li>
                <li>SQL (PostgreSQL/SQLite)</li>
              </ul>
            </div>
            <div className="p-4 rounded-2xl hover:bg-white hover:shadow-sm transition-all border border-transparent hover:border-slate-100">
              <h3 className="font-bold text-slate-900 mb-3 text-lg">Infrastructure</h3>
              <ul className="text-slate-600 space-y-2 text-sm md:text-base">
                <li>Linux Admin (Ubuntu/Debian)</li>
                <li>Cloud Infrastructure</li>
                <li>Network Configuration</li>
              </ul>
            </div>
            <div className="p-4 rounded-2xl hover:bg-white hover:shadow-sm transition-all border border-transparent hover:border-slate-100">
              <h3 className="font-bold text-slate-900 mb-3 text-lg">Specialized</h3>
              <ul className="text-slate-600 space-y-2 text-sm md:text-base">
                <li>Technical Writing</li>
                <li>UML System Design</li>
                <li>Cybersecurity Analysis</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 4. PROFESSIONAL EXPERIENCE */}
        <section id="experience" className="mb-24 scroll-mt-24">
          <h2 className="text-xs uppercase tracking-[0.3em] font-bold text-slate-400 mb-8">Career Path</h2>
          <div className="space-y-12">
            <div className="relative pl-8 border-l-2 border-blue-600 group">
              <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-blue-600 ring-4 ring-white group-hover:scale-125 transition-transform"></div>
              <div className="flex flex-col md:flex-row md:justify-between md:items-center">
                <h3 className="text-xl font-bold text-slate-900">Technical Project Lead</h3>
                <span className="text-sm font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full mt-2 md:mt-0">Huddsonbay • 2025 - Present</span>
              </div>
              <p className="mt-3 text-slate-600 leading-relaxed max-w-2xl">
                Directing technical strategy and managing infrastructure for enterprise-level retail systems. 
              </p>
            </div>
            <div className="relative pl-8 border-l-2 border-slate-200 group">
              <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-slate-300 ring-4 ring-white group-hover:bg-blue-400 transition-colors"></div>
              <div className="flex flex-col md:flex-row md:justify-between md:items-center">
                <h3 className="text-xl font-bold text-slate-800">IT Data Specialist</h3>
                <span className="text-sm font-medium text-slate-500 mt-2 md:mt-0">CloudFactory • 2023 - 2025</span>
              </div>
              <p className="mt-3 text-slate-600 leading-relaxed max-w-2xl">
                Optimized data pipelines and provided advanced technical support for cloud-based software environments.
              </p>
            </div>
          </div>
        </section>

        {/* 5. PROJECTS */}
        <section id="projects" className="mb-20 scroll-mt-24">
          <h2 className="text-xs uppercase tracking-[0.3em] font-bold text-slate-400 mb-8">Featured Work</h2>
          <div className="group bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-slate-200 hover:shadow-xl hover:border-blue-200 hover:-translate-y-1 transition-all duration-300">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
              <h3 className="text-2xl font-bold text-slate-900">Safari Retail Inventory System</h3>
              <div className="flex gap-2 mt-4 md:mt-0">
                {['C#', 'SQLite', 'UML'].map(tag => (
                  <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-md text-[10px] font-bold uppercase tracking-widest">{tag}</span>
                ))}
              </div>
            </div>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              An enterprise-ready inventory solution focusing on data persistence and architectural clarity. Includes full system flowcharts and class documentation.
            </p>
            <div className="pt-6 border-t border-slate-100 flex flex-wrap gap-6">
              <a 
                href="https://github.com/evans-njoroge-it" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-sm font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 group/link"
              >
                View Repository <span className="group-hover/link:translate-x-1 transition-transform">→</span>
              </a>
              <a 
                href="#" 
                className="text-sm font-bold text-slate-500 hover:text-slate-900 flex items-center gap-1 transition-colors"
                title="Technical documentation is under preparation"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                System Documentation
              </a>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-white border-t border-slate-200 py-12 px-8 text-center">
        <p className="text-slate-400 text-sm">© 2026 Evans Njoroge • Built with Next.js & TypeScript</p>
      </footer>

    </div>
  );
}