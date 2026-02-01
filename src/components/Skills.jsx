const skillCategories = [
  {
    category: 'Frontend',
    items: ['React', 'JavaScript', 'TypeScript', 'HTML5 & CSS3', 'Tailwind CSS', 'Responsive Design'],
  },
  {
    category: 'Backend & Tools',
    items: ['Node.js', 'Express', 'REST APIs', 'MongoDB', 'PostgreSQL'],
  },
  {
    category: 'Testing & Automation',
    items: ['Playwright', 'Jest', 'Testing Library', 'E2E Testing', 'JS Automation'],
  },
  {
    category: 'DevOps & CI/CD',
    items: ['GitHub Actions', 'Docker', 'CI/CD Pipelines', 'Git', 'Vercel', 'Railway'],
  },
  {
    category: 'Best Practices',
    items: ['Accessibility (WCAG)', 'Performance Optimization', 'SEO', 'Code Review'],
  },
]

export default function Skills() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto scroll-mt-14" id="Skills">
      <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12 text-center animate-fade-in-up drop-shadow-2xl">
        Skills & Expertise
      </h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category, idx) => (
          <div
            key={category.category}
            className="card-gradient-solid rounded-3xl p-6 shadow-2xl hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)] transition-all duration-500 hover:-translate-y-2 hover:rotate-1 animate-fade-in-up border-2 border-white/20"
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            <h3 className="text-xl font-bold bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent mb-4">
              {category.category}
            </h3>
            <ul className="space-y-2" role="list">
              {category.items.map((skill) => (
                <li key={skill} className="flex items-center gap-2 text-slate-200 hover:text-cyan-300 transition-colors">
                  <svg className="w-5 h-5 text-cyan-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-sm font-semibold">{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
