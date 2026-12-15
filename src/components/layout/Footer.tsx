import { GithubIcon, LinkedinIcon } from '@/components/ui';

const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    href: 'https://github.com/omjoshi-2307',
    icon: GithubIcon,
    label: 'Om Joshi GitHub Profile (opens in new tab)',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/0m-joshi2307/',
    icon: LinkedinIcon,
    label: 'Om Joshi LinkedIn Profile (opens in new tab)',
  },
] as const;

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer aria-label="Site Footer" className="relative z-10 border-t border-[#292929]/80 bg-transparent px-6 py-12 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="font-heading text-lg font-medium uppercase tracking-tight text-white sm:text-xl">OM ARUN JOSHI</div>
            <div className="font-mono text-xs uppercase tracking-widest text-[#858585]">B.TECH. INFORMATION TECHNOLOGY STUDENT</div>
          </div>
          <nav aria-label="Professional profiles" className="flex flex-wrap items-center gap-5 font-mono text-xs">
            {SOCIAL_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <a key={link.name} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label} className="inline-flex items-center gap-2 text-[#A3A3A3] transition-colors hover:text-white">
                  <Icon className="h-3.5 w-3.5" />
                  <span>{link.name}</span>
                </a>
              );
            })}
          </nav>
        </div>
        <div className="flex flex-col items-start justify-between gap-3 border-t border-[#292929]/40 pt-6 font-mono text-xs text-[#858585] md:flex-row md:items-center">
          <span>PUNE, INDIA · © {currentYear} OM ARUN JOSHI</span>
          <span>BUILT THROUGH LEARNING AND PRACTICE.</span>
        </div>
      </div>
    </footer>
  );
}
