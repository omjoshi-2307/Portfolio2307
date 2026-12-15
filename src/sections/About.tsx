import { motion, useReducedMotion } from 'motion/react';

const APPROACH = [
  'Explore a concept before choosing an implementation.',
  'Build practical projects to apply what I learn.',
  'Collaborate, test, debug and improve.',
];

export function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 border-t border-[#292929] bg-transparent px-6 py-20 sm:px-8 sm:py-28 lg:px-12"
    >
      <div className="mx-auto max-w-7xl space-y-10">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.55 }}
          className="space-y-3"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-[#858585]">
            02 / ABOUT ME
          </p>
          <h2 id="about-heading" className="font-heading text-4xl font-medium uppercase tracking-tight text-white sm:text-5xl lg:text-6xl">
            A LITTLE ABOUT ME.
          </h2>
          <div className="h-px w-full bg-[#292929]" />
        </motion.div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-5 lg:col-span-8">
            <p className="font-sans text-lg leading-relaxed text-white sm:text-xl">
              I&apos;m an Information Technology student interested in software development and emerging technologies.
            </p>
            <p className="font-sans text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
              I enjoy exploring technology, working on practical projects, collaborating with others, and learning new things through hands-on experience.
            </p>
          </div>

          <div className="space-y-5 border-t border-[#292929] pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-white">
              HOW I APPROACH LEARNING
            </h3>
            <ul className="space-y-3">
              {APPROACH.map((item, index) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-[#A3A3A3]">
                  <span className="font-mono text-xs text-[#858585]">0{index + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 border-t border-[#292929] pt-6 font-mono text-xs sm:grid-cols-3">
          <div className="space-y-1">
            <p className="text-[10px] uppercase tracking-widest text-[#858585]">EDUCATION</p>
            <p className="text-white">B.Tech. Information Technology</p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] uppercase tracking-widest text-[#858585]">INSTITUTION</p>
            <p className="text-white">PCET&apos;s NMIET, Pune</p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] uppercase tracking-widest text-[#858585]">LOCATION</p>
            <p className="text-white">Pune, Maharashtra, India</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
