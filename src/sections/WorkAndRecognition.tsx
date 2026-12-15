import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '@/components/ui';

const projects = [
  {
    number: '01',
    name: 'AssetLoop',
    kind: 'Full-stack product · Solo build',
    context: 'ABCNMIET PromptWars · December 2026',
    summary: 'A platform for businesses, startups and event organisers to put underused assets back to work through rental, resale and reuse.',
    role: 'I designed and built the application end to end: the React interface, server functions, data model integrations and the workflows connecting people with available assets.',
    details: [
      { label: 'Discovery', value: 'Owners publish available assets; requesters can describe what they need.' },
      { label: 'Matching', value: 'SmartMatch connects requirements with listings, including multi-item requests and partial fulfilment.' },
      { label: 'Transactions', value: 'Booking flows bring matched assets into a clearer hand-off process.' },
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Supabase', 'PostgreSQL', 'Vercel Functions'],
    repository: 'https://github.com/omjoshi-2307/AssetLoop',
    demo: 'https://assetloop-platform.vercel.app/',
    featured: true,
  },
  {
    number: '02',
    name: 'SureD',
    kind: 'Collaborative build · Frontend',
    context: 'Team Obscura · 21-Day Stellar Builder Sprint',
    summary: 'A rental security-deposit escrow concept that uses confirmation-based workflows for handling deposit release and refunds.',
    role: 'I contributed the React frontend: reusable interface components, dashboards, forms and user flows, and later worked on the V2 interface redesign. Backend and blockchain work was collaborative.',
    details: [
      { label: 'My focus', value: 'Frontend architecture, dashboards, forms and user-facing workflows.' },
      { label: 'Collaboration', value: 'Worked with the team to connect interface states with backend and blockchain functionality.' },
      { label: 'Sprint role', value: 'Team member; the project was shortlisted through the sprint’s final round.' },
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Stellar', 'Soroban'],
    repository: 'https://github.com/Khushal-93/SureD',
    demo: 'https://sure-d.vercel.app/',
  },
  {
    number: '03',
    name: 'Jal-Sanchaee-Navachar',
    kind: 'Team project · Team lead',
    context: 'Team Lumina · AISSMS Techathon 3.0',
    summary: 'A smart irrigation and water-management platform exploring how field details and weather context can inform irrigation planning.',
    role: 'I led the team and contributed to planning, integration, backend development, Firebase integration and the initial frontend.',
    details: [
      { label: 'Planning', value: 'Coordinated the team and brought the application pieces together.' },
      { label: 'Implementation', value: 'Worked on farmer onboarding, weather monitoring, irrigation planning and saved schedules.' },
      { label: 'Recognition', value: 'Shortlisted for the second round of AISSMS Techathon 3.0.' },
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'Firebase', 'Firestore', 'Open-Meteo API'],
    repository: 'https://github.com/omjoshi-2307/Jal-Sanchaee-Navachar',
    demo: 'https://jal-sanchaee-navachar-web.vercel.app/',
  },
];

export function WorkAndRecognition() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="work" aria-labelledby="work-heading" className="scroll-mt-20 border-t border-[#292929] px-6 py-24 sm:px-8 sm:py-32 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduceMotion ? 0 : 0.55 }}
          className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end"
        >
          <div className="space-y-4 lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#858585]">SELECTED WORK / 2026</p>
            <h2 id="work-heading" className="font-heading text-5xl font-medium leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Ideas are interesting.<br /><span className="italic text-[#A3A3A3]">Making them work is better.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#A3A3A3] lg:col-span-4 lg:justify-self-end">
            A few projects that show how I explore a problem, work with a team, and turn a concept into a working application.
          </p>
        </motion.div>

        <div id="projects" className="space-y-7">
          {projects.map((project) => (
            <motion.article
              key={project.number}
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: reduceMotion ? 0 : 0.5 }}
              className={project.featured
                ? 'relative overflow-hidden border border-[#525252] bg-[#0B0B0B] p-6 sm:p-9 lg:p-12'
                : 'border-t border-[#292929] py-8 sm:py-10'}
            >
              {project.featured && (
                <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full border border-[#292929] opacity-50" />
              )}
              <div className="relative grid gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="space-y-5 lg:col-span-5">
                  <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#858585]">
                    <span>{project.number}</span><span className="h-px w-8 bg-[#525252]" /><span>{project.kind}</span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-heading text-4xl font-medium tracking-tight text-white sm:text-5xl">{project.name}</h3>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#858585]">{project.context}</p>
                  </div>
                  <p className="max-w-xl text-base leading-relaxed text-[#E5E5E5] sm:text-lg">{project.summary}</p>
                  <p className="max-w-xl text-sm leading-relaxed text-[#A3A3A3]">{project.role}</p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <a href={project.repository} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 border border-[#525252] px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-white transition-colors hover:border-white">
                      <GithubIcon className="h-3.5 w-3.5" /> Source <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 bg-white px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-black transition-colors hover:bg-[#D4D4D4]">
                      Open project <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <div className="space-y-7 lg:col-span-7">
                  <div className="space-y-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#858585]">INSIDE THE BUILD</p>
                    <div className="divide-y divide-[#292929] border-y border-[#292929]">
                      {project.details.map((detail, index) => (
                        <div key={detail.label} className="grid gap-2 py-4 sm:grid-cols-[120px_1fr] sm:gap-5">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[#858585]">0{index + 1} / {detail.label}</span>
                          <p className="text-sm leading-relaxed text-[#D4D4D4]">{detail.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-3">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#858585]">TOOLS IN THIS PROJECT</p>
                    <ul className="flex flex-wrap gap-2">
                      {project.stack.map((item) => (
                        <li key={item} className="border border-[#292929] px-2.5 py-1.5 font-mono text-[10px] text-[#D4D4D4]">{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-16 grid gap-8 border-t border-[#292929] pt-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#858585]">ALSO PART OF MY JOURNEY</p>
            <h3 className="mt-3 font-heading text-3xl text-white">Learning in public.</h3>
          </div>
          <div className="space-y-4 md:col-span-8">
            <p className="max-w-2xl text-sm leading-relaxed text-[#A3A3A3]">
              Outside these builds, I contribute to the technical community at OWASP NMIET as a DevOps Team Member and take part in collaborative learning and hackathon environments.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-3 font-mono text-[10px] uppercase tracking-wider text-[#D4D4D4]">
              <span>OWASP NMIET</span><span>Google Cloud Study Jams 2025</span><span>NSOC / GSoC Org Finder</span><span>GSSoC 2026</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WorkAndRecognition;
