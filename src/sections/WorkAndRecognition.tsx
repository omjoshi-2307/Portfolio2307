import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '@/components/ui';

interface Project {
  number: string;
  name: string;
  subtitle: string;
  role: string;
  context: string;
  period: string;
  description: string;
  contributions: string[];
  technologies: string[];
  recognition?: string;
  team?: string[];
  repository?: string;
  demo?: string;
}

const PROJECTS: Project[] = [
  {
    number: '01',
    name: 'AssetLoop',
    subtitle: 'Asset Sharing & Reuse Platform',
    role: 'Sole Developer',
    context: 'ABCNMIET PromptWars',
    period: 'December 2026',
    description: 'A platform that enables businesses, startups, and event organizers to rent, resell, and reuse underutilized assets.',
    contributions: [
      'Developed the frontend and backend functions.',
      'Integrated the database, authentication, authorization, and application workflows.',
      'Implemented listing management, requirements, intelligent matching, bookings, and multi-item requirement workflows.',
      'Performed application testing, debugging, and deployment.',
    ],
    technologies: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Supabase', 'PostgreSQL', 'Vercel Functions'],
    repository: 'https://github.com/omjoshi-2307/AssetLoop',
    demo: 'https://assetloop-platform.vercel.app/',
  },
  {
    number: '02',
    name: 'SureD',
    subtitle: 'Blockchain-Based Rental Security Deposit Platform',
    role: 'Frontend Developer & Contributor',
    context: 'Team Obscura',
    period: 'July 2026 – Present',
    description: 'A blockchain-based escrow platform designed for secure deposit management and confirmation-based fund release.',
    contributions: [
      'Developed the frontend, reusable React components, dashboards, forms, and user workflows.',
      'Contributed to the V2 frontend redesign and user experience improvements.',
      'Collaborated with team members on integrating the application interface with its backend and blockchain functionality.',
    ],
    technologies: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'Rust', 'Stellar', 'Soroban'],
    recognition: 'Shortlisted through the final round of the 21-Day Stellar Builder Sprint.',
    repository: 'https://github.com/Khushal-93/SureD',
    demo: 'https://sure-d.vercel.app/',
  },
  {
    number: '03',
    name: 'Jal-Sanchaee-Navachar',
    subtitle: 'Smart Irrigation & Water Management Platform',
    role: 'Team Lead',
    context: 'Team Lumina · AISSMS Techathon 3.0',
    period: 'February 2026',
    description: 'A smart irrigation and water management platform for farmers.',
    contributions: [
      'Led development and coordinated project planning, team contributions, and application integration.',
      'Contributed to backend development, Firebase integration, and initial frontend development.',
      'Implemented farmer registration, authentication, weather monitoring, irrigation planning, and four-week irrigation schedules.',
      'Incorporated rainfall-adjusted water estimates to support irrigation decisions.',
    ],
    technologies: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'Firebase Authentication', 'Firestore', 'Open-Meteo API'],
    recognition: 'Shortlisted for the second round of AISSMS Techathon 3.0.',
    team: ['Om Joshi (Team Lead)', 'Aarya Deshmukh', 'Swapnil Bramhankar', 'Khushi Goud'],
    repository: 'https://github.com/omjoshi-2307/Jal-Sanchaee-Navachar',
    demo: 'https://jal-sanchaee-navachar-web.vercel.app/',
  },
];

const PARTICIPATION = [
  { name: '21-Day Stellar Builder Sprint', detail: 'SureD · Team Member' },
  { name: 'AISSMS Techathon 3.0', detail: 'Jal-Sanchaee-Navachar · Team Lead' },
  { name: 'Anveshana 2026–27', detail: 'CivicLoop · Team Lead' },
  { name: 'Smart India Hackathon (SIH)', detail: 'DepthWizard · Team Lead' },
  { name: 'Adobe University Hackathon', detail: 'Team Lead' },
  { name: 'INNOVATE 4 IMPACT: AI4SDG Global Hackathon 2026', detail: 'Team Member' },
  { name: 'National Student Open Source Contribution (NSOC)', detail: 'Contributor to GSoC Org Finder' },
  { name: 'GirlScript Summer of Code (GSSoC) 2026', detail: 'Participant' },
];

export function WorkAndRecognition() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = {
    initial: shouldReduceMotion ? false : { opacity: 0, y: 14 },
    whileInView: shouldReduceMotion ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.08 },
    transition: { duration: shouldReduceMotion ? 0 : 0.5 },
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="scroll-mt-20 border-t border-[#292929] bg-transparent px-6 py-20 sm:px-8 sm:py-28 lg:px-12"
    >
      <div className="mx-auto max-w-7xl space-y-16 sm:space-y-20">
        <motion.div {...reveal} className="space-y-4">
          <p className="font-mono text-xs uppercase tracking-widest text-[#858585]">04 / WORK &amp; RECOGNITION</p>
          <h2 id="work-heading" className="font-heading text-4xl font-medium uppercase tracking-tight text-white sm:text-6xl">
            Projects &amp; Experience.
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
            A selection of projects I have worked on, the contributions I made, and technical activities I have participated in.
          </p>
        </motion.div>

        <div id="projects" className="scroll-mt-24 space-y-8">
          <div className="border-b border-[#292929] pb-4">
            <p className="font-mono text-xs uppercase tracking-widest text-[#858585]">04.1 / SELECTED PROJECTS</p>
            <h3 className="mt-2 font-heading text-3xl font-medium uppercase text-white sm:text-4xl">Things I&apos;ve Worked On.</h3>
          </div>

          <div className="space-y-5">
            {PROJECTS.map((project) => (
              <motion.article
                key={project.number}
                {...reveal}
                className="space-y-6 border border-[#292929] bg-[#0A0A0A] p-6 sm:p-8 lg:p-9"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-[#292929] pb-5 sm:flex-row sm:items-start">
                  <div className="space-y-2">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-[#858585]">
                      PROJECT {project.number} / {project.period}
                    </p>
                    <h4 className="font-heading text-2xl font-medium tracking-tight text-white sm:text-3xl">{project.name}</h4>
                    <p className="text-sm text-[#A3A3A3]">{project.subtitle}</p>
                  </div>
                  <div className="space-y-1 text-left sm:text-right">
                    <p className="text-sm font-medium text-white">{project.role}</p>
                    <p className="font-mono text-xs text-[#858585]">{project.context}</p>
                  </div>
                </div>

                <p className="max-w-4xl text-sm leading-relaxed text-[#D4D4D4] sm:text-base">{project.description}</p>

                <div className="space-y-3">
                  <h5 className="font-mono text-xs font-semibold uppercase tracking-widest text-white">My Contributions</h5>
                  <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {project.contributions.map((item) => (
                      <li key={item} className="flex gap-2 text-sm leading-relaxed text-[#A3A3A3]">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#A3A3A3]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {project.recognition && (
                  <p className="border-l border-[#737373] pl-3 text-sm leading-relaxed text-[#D4D4D4]">
                    <span className="font-medium text-white">Recognition: </span>{project.recognition}
                  </p>
                )}

                {project.team && (
                  <div className="space-y-2">
                    <h5 className="font-mono text-xs font-semibold uppercase tracking-widest text-white">Team</h5>
                    <p className="text-sm text-[#A3A3A3]">{project.team.join(' · ')}</p>
                  </div>
                )}

                <div className="space-y-3 border-t border-[#292929] pt-5">
                  <h5 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#858585]">Technologies</h5>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span key={technology} className="border border-[#292929] px-2.5 py-1.5 text-xs text-[#D4D4D4]">
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  {project.repository && (
                    <a href={project.repository} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 border border-[#404040] px-4 py-2 font-mono text-xs uppercase tracking-wider text-white transition-colors hover:border-white">
                      <GithubIcon className="h-3.5 w-3.5" /> Repository <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 bg-white px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-black transition-colors hover:bg-[#D4D4D4]">
                      Live Demo <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <div id="experience" className="scroll-mt-24 space-y-8 border-t border-[#292929] pt-10">
          <div className="space-y-2 border-b border-[#292929] pb-4">
            <p className="font-mono text-xs uppercase tracking-widest text-[#858585]">04.2 / EXPERIENCE &amp; PARTICIPATION</p>
            <h3 className="font-heading text-3xl font-medium uppercase text-white sm:text-4xl">Communities &amp; Activities.</h3>
          </div>

          <article className="border border-[#292929] bg-[#0A0A0A] p-6 sm:p-8">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#858585]">POSITION OF RESPONSIBILITY</p>
            <h4 className="mt-2 font-heading text-2xl font-medium text-white">DevOps Team Member — OWASP NMIET</h4>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#A3A3A3]">
              Active member of the college&apos;s technical community, participating in collaborative technical activities and learning initiatives.
            </p>
          </article>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {PARTICIPATION.map((item, index) => (
              <article key={item.name} className="flex gap-4 border-b border-[#292929] py-4">
                <span className="font-mono text-xs text-[#858585]">0{index + 1}</span>
                <div className="space-y-1">
                  <h4 className="text-sm font-medium text-white">{item.name}</h4>
                  <p className="text-xs leading-relaxed text-[#858585]">{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div id="education" className="scroll-mt-24 space-y-8 border-t border-[#292929] pt-10">
          <div className="space-y-2 border-b border-[#292929] pb-4">
            <p className="font-mono text-xs uppercase tracking-widest text-[#858585]">04.3 / EDUCATION</p>
            <h3 className="font-heading text-3xl font-medium uppercase text-white sm:text-4xl">Academic Background.</h3>
          </div>
          <article className="flex flex-col justify-between gap-4 border border-[#292929] bg-[#0A0A0A] p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="space-y-2">
              <h4 className="font-heading text-xl font-medium text-white sm:text-2xl">B.Tech. — Information Technology</h4>
              <p className="text-sm text-[#A3A3A3]">PCET&apos;s Nutan Maharashtra Institute of Engineering and Technology, Pune</p>
              <p className="font-mono text-xs text-[#858585]">2025–2029 · Expected</p>
            </div>
            <div className="sm:text-right">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#858585]">FIRST-YEAR CGPA</p>
              <p className="mt-1 font-heading text-3xl font-medium text-white">8.2</p>
            </div>
          </article>
        </div>

        <div id="certifications" className="scroll-mt-24 space-y-8 border-t border-[#292929] pt-10">
          <div className="space-y-2 border-b border-[#292929] pb-4">
            <p className="font-mono text-xs uppercase tracking-widest text-[#858585]">04.4 / CERTIFICATION &amp; RECOGNITION</p>
            <h3 className="font-heading text-3xl font-medium uppercase text-white sm:text-4xl">Certification.</h3>
          </div>
          <article className="border border-[#292929] bg-[#0A0A0A] p-6 sm:p-8">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#858585]">2025</p>
            <h4 className="mt-2 font-heading text-2xl font-medium text-white">Google Cloud Study Jams 2025</h4>
            <p className="mt-2 text-sm text-[#A3A3A3]">Certificate of Excellence</p>
          </article>
        </div>

        <div id="languages" className="scroll-mt-24 space-y-5 border-t border-[#292929] pt-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#858585]">04.5 / LANGUAGES</p>
            <h3 className="mt-2 font-heading text-3xl font-medium uppercase text-white">Languages.</h3>
          </div>
          <p className="text-sm text-[#D4D4D4]">English <span className="px-2 text-[#737373]">·</span> Hindi <span className="px-2 text-[#737373]">·</span> Marathi</p>
        </div>
      </div>
    </section>
  );
}

export default WorkAndRecognition;
