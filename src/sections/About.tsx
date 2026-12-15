import { motion, useReducedMotion } from 'motion/react';

const PRINCIPLES = [
  { index: '01', title: 'Start with the problem', body: 'Understand what needs to work before choosing a stack or reaching for a new tool.' },
  { index: '02', title: 'Build to understand', body: 'Use practical projects to turn unfamiliar ideas into something I can test, question and improve.' },
  { index: '03', title: 'Make the pieces connect', body: 'Think about the interface, data, backend behaviour and the experience as one system.' },
];

export function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 border-t border-[#292929] bg-transparent px-6 py-20 sm:px-8 sm:py-28 lg:px-12"
    >
      <div className="mx-auto max-w-7xl space-y-10">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: reduceMotion ? 0 : 0.55 }}
          className="space-y-3"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-[#858585]">02 / ABOUT ME</p>
          <h2 id="about-heading" className="font-heading text-4xl font-medium uppercase tracking-tight text-white sm:text-5xl lg:text-6xl">
            A Little About Me.
          </h2>
          <div className="h-px w-full bg-[#292929]" />
        </motion.div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-5 lg:col-span-8">
            <p className="font-sans text-lg leading-relaxed text-white sm:text-xl">
              I&apos;m an Information Technology student interested in software development and emerging technologies.
            </p>
            <p className="font-sans text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
              I enjoy exploring technology, building practical projects, collaborating with others, and learning through hands-on experience. I prefer showing what I have actually built and being clear about the part I contributed.
            </p>
          </div>

          <div className="space-y-5 border-t border-[#292929] pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-white">
              HOW I APPROACH BUILDING
            </h3>
            <ul className="space-y-3">
              {PRINCIPLES.map((item) => (
                <li key={item.index} className="flex gap-3 text-sm leading-relaxed text-[#A3A3A3]">
                  <span className="font-mono text-xs text-[#858585]">{item.index}</span>
                  <span><span className="text-white">{item.title}.</span> {item.body}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
