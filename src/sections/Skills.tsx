import { motion, useReducedMotion } from 'motion/react';

const TOOL_GROUPS = [
  { title: 'Languages', items: 'C · C++ · Python · JavaScript · TypeScript · Rust' },
  { title: 'Frontend', items: 'HTML · CSS · React · Vite · Tailwind CSS' },
  { title: 'Backend & data', items: 'Node.js · Express.js · Fastify · PostgreSQL · Supabase · Firebase · MongoDB' },
  { title: 'Workflow & platforms', items: 'Git · GitHub · Docker · Vercel · Render · Stellar · Soroban' },
];

const EXPLORING = ['AI & Agentic AI', 'AI-powered software development', 'Software architecture', 'System design', 'DevOps & cloud', 'Cybersecurity', 'Blockchain & Web3'];

export function Skills() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="skills" aria-labelledby="skills-heading" className="scroll-mt-20 border-t border-[#292929] px-6 py-24 sm:px-8 sm:py-32 lg:px-12">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="space-y-5 lg:col-span-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#858585]">TOOLS & CURIOSITIES</p>
          <h2 id="skills-heading" className="font-heading text-5xl font-medium leading-[0.95] text-white sm:text-6xl">
            A toolkit,<br /><span className="italic text-[#A3A3A3]">not a checklist.</span>
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-[#858585]">
            These are technologies I’ve used across coursework, personal builds and team projects. Familiarity differs from one tool to another; the projects above show where they have been applied.
          </p>
        </div>

        <div className="space-y-0 border-t border-[#292929] lg:col-span-8">
          {TOOL_GROUPS.map((group, index) => (
            <motion.div
              key={group.title}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : index * 0.06 }}
              className="grid gap-3 border-b border-[#292929] py-5 sm:grid-cols-[180px_1fr] sm:gap-6"
            >
              <h3 className="font-mono text-[10px] uppercase tracking-wider text-[#858585]">{group.title}</h3>
              <p className="text-sm leading-relaxed text-[#D4D4D4]">{group.items}</p>
            </motion.div>
          ))}

          <div className="space-y-4 pt-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#858585]">WHAT I’M EXPLORING</p>
            <ul className="flex flex-wrap gap-2">
              {EXPLORING.map((item) => (
                <li key={item} className="border border-[#292929] px-3 py-2 text-xs text-[#D4D4D4]">{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
