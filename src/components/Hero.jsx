export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-4 sm:px-6 pt-16 max-w-5xl mx-auto" id="Hero">
      <div className="animate-fade-in-up">
        <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight">
          <span className="block text-white mb-2 animate-pulse-slow">Hi, I'm</span>
          <span className="block text-gradient animate-float">Gopal Sharma</span>
        </h1>
        <p className="mt-6 text-xl sm:text-2xl text-white max-w-2xl leading-relaxed drop-shadow-lg">
          I build fast, accessible, and responsive web interfaces with <span className="font-bold text-yellow-300">React</span> and <span className="font-bold text-cyan-300">Node.js</span>.
        </p>
        <p className="mt-4 text-lg text-white/90 max-w-2xl drop-shadow-md">
          Specializing in automation, CI/CD, and creating seamless user experiences.
        </p>
      </div>
      <div className="mt-10 flex flex-wrap gap-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        <a
          href="#Projects"
          className="group inline-flex items-center justify-center px-8 py-4 rounded-2xl bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-white font-bold hover:from-yellow-500 hover:via-orange-600 hover:to-red-600 transition-all duration-300 hover:scale-110 animate-glow focus:outline-none focus:ring-4 focus:ring-yellow-300 shadow-2xl"
        >
          View my work
          <svg className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
        <a
          href="#Contact"
          className="group inline-flex items-center justify-center px-8 py-4 rounded-2xl border-2 border-white/50 text-white font-bold backdrop-blur-md hover:bg-white/20 hover:border-white transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-4 focus:ring-white/50 shadow-xl"
        >
          Get in touch
          <svg className="ml-2 w-5 h-5 group-hover:rotate-12 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </a>
      </div>
    </section>
  )
}
