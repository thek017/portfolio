export default function About() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 max-w-5xl mx-auto scroll-mt-16" id="About">
      <div className="card-gradient-solid rounded-3xl p-8 sm:p-12 shadow-2xl animate-fade-in-up hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)] transition-all duration-500 border-2 border-white/20">
        <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent mb-6">
          About Me
        </h2>
        <div className="space-y-4 text-slate-200 leading-relaxed text-lg">
          <p>
            I'm a <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">frontend-focused developer</span> with experience in React, Node.js, and building interfaces that are
            accessible, performant, and easy to use. I care deeply about responsive design, automation, and making the web work for everyone.
          </p>
          <p>
            My expertise spans <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">end-to-end testing with Playwright</span>, setting up robust <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500">CI/CD pipelines</span>, and crafting
            delightful user experiences that balance aesthetics with functionality.
          </p>
          <p className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
            Open to freelance and project work — let's build something amazing together.
          </p>
        </div>
      </div>
    </section>
  )
}
