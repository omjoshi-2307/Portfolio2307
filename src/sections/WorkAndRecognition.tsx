import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '@/components/ui';

const projects = [
  {
    number: '01',
    name: 'AssetLoop',
    subtitle: 'Asset Sharing & Reuse Platform',
    role: 'Sole Developer',
    context: 'ABCNMIET PromptWars · December 2026',
    summary: 'A platform for businesses, startups and event organisers to put underused assets back to work through rental, resale and reuse.',
    contribution: 'I designed and built the application end to end, including the React interface, server functions, data integrations and the workflows connecting owners with people looking for assets.',
    details: [
      'Owners can publish available assets while requesters describe what they need.',
      'SmartMatch connects requirements with listings, including multi-item requests and partial fulfilment.',
      'Booking workflows support the hand-off between asset owners and requesters.',
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Supabase', 'PostgreSQL', 'Vercel Functions'],
    repository: 'https://github.com/omjoshi-2307/AssetLoop',
    demo: 'https://assetloop-platform.vercel.app/',
  },
  {
    number: '02',
    name: 'SureD',
    subtitle: 'Blockchain-Based Rental Security Deposit Platform',
    role: 'Frontend Developer & Contributor',
    context: 'Team Obscura · 21-Day Stellar Builder Sprint',
    summary: 'A rental security-deposit escrow concept that uses confirmation-based workflows for handling deposit release and refunds.',
    contribution: 'I contributed to the React frontend through reusable components, dashboards, forms and user flows, and later worked on the V2 interface redesign. Backend and blockchain work was collaborative.',
    details: [
      'Built and refined frontend components, dashboards and user-facing forms.',
      'Worked with the team to connect interface states to backend and blockchain functionality.',
      'Participated as a team member; the project was shortlisted through the sprint’s final round.',
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Stellar', 'Soroban'],
    repository: 'https://github.com/Khushal-93/SureD',
    demo: 'https://sure-d.vercel.app/',
  },
  {
    number: '03',
    name: 'Jal-Sanchaee-Navachar',
    subtitle: 'Smart Irrigation & Water Management Platform',
    role: 'Team Lead',
    context: 'Team Lumina · AISSMS Techathon 3.0 · February 2026',
    summary: 'A smart irrigation and water-management platform exploring how field details and weather context can inform irrigation planning.',
    contribution: 'I led the team and contributed to planning, integration, backend development, Firebase integration and the initial frontend.',
    details: [
      'Coordinated the team and brought the application components together.',
      'Worked on farmer onboarding, weather monitoring, irrigation planning and saved schedules.',
      'Shortlisted for the second round of AISSMS Techathon 3.0.',
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'Firebase', 'Firestore', 'Open-Meteo API'],
    repository: 'https://github.com/omjoshi-2307/Jal-Sanchaee-Navachar',
    demo: 'https://jal-sanchaee-navachar-web.vercel.app/',
  },
];

const COMMUNITY = [
  { name: 'OWASP NMIET', detail: 'DevOps Team Member' },
  { name: 'Google Cloud Study Jams 2025', detail: 'Certificate of Excellence' },
  { name: 'NSOC', detail: 'Contributor to GSoC Org Finder' },
  { name: 'GSSoC 2026', detail: 'Participant' },
];

export function WorkAndRecognition() {
  const reduceMotion = useReducedMotion();

  const reveal = {
    initial: reduceMotion ? false : { opacity: 0, y: 22 },
    whileInView: reduceMotion ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.08 },
    transition: { duration: reduceMotion ? 0 : 0.5 },
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="scroll-mt-20 border-t border-[#292929] bg-transparent px-6 py-20 sm:px-8 sm:py-28 lg:px-12"
    >
      <div className="mx-auto max-w-7xl space-y-12 sm:space-y-16">
        <motion.div {...reveal} className="space-y-4">
          <p className="font-mono text-xs uppercase tracking-widest text-[#858585]">04 / WORK &amp; RECOGNITION</p>
          <h2 id="work-heading" className="font-heading text-4xl font-medium uppercase tracking-tight text-white sm:text-6xl">
            Projects &amp; Experience.
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
            Selected work, the contributions I made, and the technical communities I learn with.
          </p>
        </motion.div>

        <div id="projects" className="scroll-mt-24 space-y-8">
          <div className="border-b border-[#292929] pb-4">
            <p className="font-mono text-xs uppercase tracking-widest text-[#858585]">04.1 / SELECTED PROJECTS</p>
            <h3 className="mt-2 font-heading text-3xl font-medium uppercase text-white sm:text-4xl">Things I&apos;ve Worked On.</h3>
          </div>

          <div className="space-y-5">
            {projects.map((project, index) => (
              <motion.article
                key={project.number}
                {...reveal}
                style={{ position: 'sticky', top: '6rem', zIndex: index + 1 }}
                className="space-y-6 border border-[#292929] bg-[#0A0A0A] p-6 sm:p-8 lg:p-9"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-[#292929] pb-5 sm:flex-row sm:items-start">
                  <div className="space-y-2">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-[#858585]">
                      PROJECT {project.number} / SELECTED WORK
                    </p>
                    <h4 className="font-heading text-2xl font-medium tracking-tight text-white sm:text-3xl">{project.name}</h4>
                    <p className="text-sm text-[#A3A3A3]">{project.subtitle}</p>
                  </div>
                  <div className="space-y-1 text-left sm:text-right sm:max-w-[18rem]">
                    <p className="text-sm font-medium text-white">{project.role}</p>
                    <p className="font-mono text-xs leading-relaxed text-[#858585]">{project.context}</p>
                  </div>
                </div>

                <p className="max-w-4xl text-sm leading-relaxed text-[#D4D4D4] sm:text-base">{project.summary}</p>

                <div className="space-y-3">
                  <h5 className="font-mono text-xs font-semibold uppercase tracking-widest text-white">My Contribution</h5>
                  <p className="max-w-4xl text-sm leading-relaxed text-[#A3A3A3]">{project.contribution}</p>
                </div>

                <div className="space-y-3">
                  <h5 className="font-mono text-xs font-semibold uppercase tracking-widest text-white">Inside the Build</h5>
                  <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {project.details.map((item) => (
                      <li key={item} className="flex gap-2 text-sm leading-relaxed text-[#A3A3A3]">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#A3A3A3]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 border-t border-[#292929] pt-5">
                  <h5 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#858585]">Technologies</h5>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((technology) => (
                      <span key={technology} className="border border-[#292929] px-2.5 py-1.5 text-xs text-[#D4D4D4]">
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a href={project.repository} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 border border-[#404040] px-4 py-2 font-mono text-xs uppercase tracking-wider text-white transition-colors hover:border-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                    <GithubIcon className="h-3.5 w-3.5" /> Repository <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 bg-white px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-black transition-colors hover:bg-[#D4D4D4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                    Live Demo <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <div id="experience" className="scroll-mt-24 space-y-6 border-t border-[#292929] pt-10">
          <div className="space-y-2 border-b border-[#292929] pb-4">
            <p className="font-mono text-xs uppercase tracking-widest text-[#858585]">04.2 / COMMUNITY &amp; ACTIVITIES</p>
            <h3 className="font-heading text-3xl font-medium uppercase text-white sm:text-4xl">Learning in Community.</h3>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {COMMUNITY.map((item, index) => (
              <motion.article key={item.name} {...reveal} transition={{ duration: reduceMotion ? 0 : 0.5, delay: index * 0.08 }} className="flex gap-4 border-b border-[#292929] py-4">
                <span className="font-mono text-xs text-[#858585]">0{index + 1}</span>
                <div className="space-y-1">
                  <h4 className="text-sm font-medium text-white">{item.name}</h4>
                  <p className="text-xs leading-relaxed text-[#858585]">{item.detail}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default WorkAndRecognition;
