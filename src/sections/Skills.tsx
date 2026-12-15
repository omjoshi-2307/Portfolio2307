import { motion, useReducedMotion } from 'motion/react';

const SKILL_CATEGORIES = [
  {
    title: 'Programming Languages',
    items: ['C', 'C++', 'Python', 'JavaScript', 'TypeScript', 'Rust'],
  },
  {
    title: 'Web Development',
    items: ['React', 'HTML', 'CSS', 'Tailwind CSS', 'Vite', 'Node.js', 'Express.js'],
  },
  {
    title: 'Databases',
    items: ['PostgreSQL', 'Supabase', 'Firebase', 'Firestore', 'MongoDB'],
  },
  {
    title: 'Development Tools',
    items: ['Git', 'GitHub', 'Postman', 'Figma', 'Docker'],
  },
  {
    title: 'Deployment & Platforms',
    items: ['Vercel', 'Render', 'Linux', 'GitHub Actions'],
  },
  {
    title: 'Blockchain',
    items: ['Stellar', 'Soroban', 'Freighter Wallet'],
  },
  {
    title: 'AI Technologies',
    items: ['AI API Integration', 'Retrieval-Augmented Generation (RAG)', 'AI Agents'],
  },
] as const;

const TECHNICAL_INTERESTS = [
  'AI & Agentic AI',
  'AI-Powered Software Development',
  'Full-Stack Development',
  'Software Architecture',
  'System Design',
  'DevOps',
  'Cloud Computing',
  'Cybersecurity',
  'Blockchain & Web3',
] as const;

export function Skills() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-20 border-t border-[#292929] bg-transparent px-6 py-20 sm:px-8 sm:py-28 lg:px-12"
    >
      <div className="mx-auto max-w-7xl space-y-12">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.55 }}
          className="space-y-4"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-[#858585]">03 / TECHNICAL TOOLKIT</p>
          <h2 id="skills-heading" className="font-heading text-4xl font-medium uppercase tracking-tight text-white sm:text-5xl lg:text-6xl">
            Skills &amp; Technologies.
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
            Technologies and tools listed in my current technical profile. My experience with each varies by coursework, project work and independent exploration.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-x-10 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => (
            <motion.article
              key={category.title}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.45, delay: shouldReduceMotion ? 0 : index * 0.035 }}
              className="border-t border-[#292929] py-6 sm:py-7"
            >
              <h3 className="mb-4 font-heading text-xl font-semibold text-white">{category.title}</h3>
              <ul className="flex flex-wrap gap-2" aria-label={category.title}>
                {category.items.map((item) => (
                  <li key={item} className="border border-[#292929] px-2.5 py-2 text-xs text-[#D4D4D4]">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        <div className="space-y-5 border-t border-[#292929] pt-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#858585]">AREAS OF INTEREST</p>
            <h3 className="mt-2 font-heading text-2xl font-medium text-white sm:text-3xl">Currently Exploring.</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {TECHNICAL_INTERESTS.map((item) => (
              <span key={item} className="border border-[#292929] bg-[#0A0A0A] px-3 py-2 text-xs text-[#D4D4D4]">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
