import { motion, useReducedMotion } from 'motion/react';

const PRINCIPLES = [
  { index: '01', title: 'Start with the problem', body: 'Understand what needs to work before choosing a stack or reaching for a new tool.' },
  { index: '02', title: 'Build to understand', body: 'Use practical projects to turn unfamiliar ideas into something I can test, question and improve.' },
  { index: '03', title: 'Make the pieces connect', body: 'Think about the interface, data, backend behaviour and the experience as one system.' },
];

export function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-20 border-t border-[#292929] px-6 py-24 sm:px-8 sm:py-32 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: reduceMotion ? 0 : 0.5 }}
            className="space-y-6 lg:col-span-5"
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#858585]">A WAY OF WORKING</p>
            <h2 id="about-heading" className="font-heading text-5xl font-medium leading-[0.95] tracking-tight text-white sm:text-6xl">
              Curious by nature.<br /><span className="italic text-[#A3A3A3]">Practical by choice.</span>
            </h2>
            <p className="max-w-lg text-base leading-relaxed text-[#D4D4D4]">
              I’m an Information Technology student who enjoys exploring how software works by building things with it. I’m interested in the space where product ideas, engineering decisions and emerging technologies meet.
            </p>
            <p className="max-w-lg text-sm leading-relaxed text-[#858585]">
              I’m still learning, and that is part of the process. I’d rather show what I have actually built, explain my contribution clearly, and keep experimenting than pretend to know everything.
            </p>
          </motion.div>

          <div className="space-y-0 border-t border-[#292929] lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-10">
            {PRINCIPLES.map((item, index) => (
              <motion.article
                key={item.index}
                initial={reduceMotion ? false : { opacity: 0, x: 14 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : index * 0.08 }}
                className="grid gap-3 border-b border-[#292929] py-7 sm:grid-cols-[64px_1fr] sm:gap-5"
              >
                <span className="font-mono text-xs text-[#858585]">{item.index}</span>
                <div className="space-y-2">
                  <h3 className="font-heading text-2xl font-medium text-white sm:text-3xl">{item.title}</h3>
                  <p className="max-w-xl text-sm leading-relaxed text-[#A3A3A3]">{item.body}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
