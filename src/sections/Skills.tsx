import { motion, useReducedMotion } from 'motion/react';

const TOOL_GROUPS = [
  { title: 'Languages', items: 'C · C++ · Python · JavaScript · TypeScript · Rust' },
  { title: 'Frontend', items: 'HTML · CSS · React · Vite · Tailwind CSS' },
  { title: 'Backend & Data', items: 'Node.js · Express.js · Fastify · PostgreSQL · Supabase · Firebase · MongoDB' },
  { title: 'Tools & Platforms', items: 'Git · GitHub · Docker · Vercel · Render · Stellar · Soroban' },
];

const INTERESTS = [
  'AI & Agentic AI',
  'AI-Powered Software Development',
  'Full-Stack Development',
  'Software Architecture',
  'System Design',
  'DevOps & Cloud',
  'Cybersecurity',
  'Blockchain & Web3',
];

export function Skills() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-20 border-t border-[#292929] bg-transparent px-6 py-20 sm:px-8 sm:py-28 lg:px-12"
    >
      <div className="mx-auto max-w-7xl space-y-12">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: reduceMotion ? 0 : 0.55 }}
          className="space-y-4"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-[#858585]">03 / TECHNICAL TOOLKIT</p>
          <h2 id="skills-heading" className="font-heading text-4xl font-medium uppercase tracking-tight text-white sm:text-5xl lg:text-6xl">
            Skills &amp; Technologies.
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
            Technologies I have used across coursework, personal builds and team projects. My familiarity varies by tool; the projects above show where I have applied them.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-x-10 md:grid-cols-2 lg:grid-cols-4">
          {TOOL_GROUPS.map((group, index) => (
            <motion.article
              key={group.title}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : index * 0.035 }}
              className="border-t border-[#292929] py-6 sm:py-7"
            >
              <h3 className="mb-4 font-heading text-xl font-semibold text-white">{group.title}</h3>
              <p className="text-sm leading-relaxed text-[#A3A3A3]">{group.items}</p>
            </motion.article>
          ))}
        </div>

        <div className="space-y-5 border-t border-[#292929] pt-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#858585]">AREAS OF INTEREST</p>
            <h3 className="mt-2 font-heading text-2xl font-medium uppercase text-white sm:text-3xl">Currently Exploring.</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {INTERESTS.map((item) => (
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
