const projects = [
  {
    title: 'Task / Habit Tracker',
    description: 'Accessible task or habit tracker — keyboard and screen-reader friendly, responsive, with optional Node backend.',
    liveUrl: '#',
    codeUrl: '#',
    tags: ['React', 'Accessibility', 'Node.js'],
    gradient: 'from-cyan-400 via-blue-500 to-indigo-600',
  },
  {
    title: 'Landing Page',
    description: 'Responsive landing page with modern layout, semantic HTML, and accessibility-focused design.',
    liveUrl: '#',
    codeUrl: '#',
    tags: ['React', 'Responsive', 'Accessibility'],
    gradient: 'from-pink-500 via-purple-500 to-indigo-600',
  },
  {
    title: 'Dashboard / Data Viz',
    description: 'Dashboard UI with live data — React frontend and Node API; accessible tables and charts.',
    liveUrl: '#',
    codeUrl: '#',
    tags: ['React', 'Node.js', 'Data'],
    gradient: 'from-green-400 via-emerald-500 to-teal-600',
  },
]

export default function Projects() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto scroll-mt-16" id="Projects">
      <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12 text-center animate-fade-in-up drop-shadow-2xl">
        Featured Projects
      </h2>
      <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3" role="list">
        {projects.map((project, idx) => (
          <li
            key={project.title}
            className="group card-gradient-solid rounded-3xl overflow-hidden shadow-2xl hover:shadow-[0_20px_60px_rgba(0,0,0,0.5)] transition-all duration-500 hover:-translate-y-3 hover:rotate-1 animate-fade-in-up border-2 border-white/20"
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            {/* Gradient header */}
            <div className={`h-3 bg-gradient-to-r ${project.gradient} animate-pulse-slow`}></div>
            
            <div className="p-6">
              <h3 className="text-xl font-bold text-slate-200 mb-3 group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-blue-500 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                {project.title}
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-bold text-cyan-300 bg-cyan-500/20 px-3 py-1.5 rounded-full border-2 border-cyan-400/50 hover:scale-110 transition-transform"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="flex gap-3">
                <a
                  href={project.liveUrl}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 text-white text-sm font-bold hover:from-cyan-600 hover:via-blue-600 hover:to-purple-700 transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-4 focus:ring-cyan-400 shadow-lg"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Live
                </a>
                <a
                  href={project.codeUrl}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-slate-400 text-slate-300 text-sm font-bold hover:border-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10 transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-4 focus:ring-slate-400 shadow-lg"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                  Code
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
