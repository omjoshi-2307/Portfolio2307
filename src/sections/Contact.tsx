import { ArrowUpRight, Mail } from 'lucide-react';

const PROFILE_LINKS = [
  { name: 'GitHub', href: 'https://github.com/omjoshi-2307', detail: 'Projects and code' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/0m-joshi2307/', detail: 'Professional profile' },
  { name: 'Google Developer Profile', href: 'https://g.dev/omjoshi2307', detail: 'Developer profile' },
  { name: 'Credly', href: 'https://www.credly.com/users/om-joshi2623', detail: 'Badges and credentials' },
] as const;

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 relative z-10 bg-transparent px-6 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-7xl space-y-12">
        <div className="max-w-3xl space-y-5">
          <p className="font-mono text-xs uppercase tracking-widest text-[#858585]">LET&apos;S CONNECT</p>
          <h2 id="contact-heading" className="font-heading text-4xl font-medium uppercase leading-tight tracking-tight text-white sm:text-6xl">
            Get in touch.
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
            Interested in connecting or discussing technology and projects? You can reach me by email.
          </p>
        </div>

        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#292929] bg-[#0A0A0A]/85 p-7 sm:p-10 md:flex-row md:items-center">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-widest text-[#858585]">EMAIL</p>
            <a href="mailto:omjoshi2307@gmail.com" className="break-all font-mono text-xl font-medium text-white underline-offset-4 hover:underline sm:text-2xl">
              omjoshi2307@gmail.com
            </a>
          </div>
          <a
            href="mailto:omjoshi2307@gmail.com"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-black transition-colors hover:bg-[#D4D4D4]"
          >
            <Mail className="h-4 w-4" />
            Email me
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="space-y-4">
          <p className="font-mono text-xs uppercase tracking-widest text-[#858585]">PROFILES</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PROFILE_LINKS.map((profile) => (
              <a
                key={profile.name}
                href={profile.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border border-[#292929] bg-[#0A0A0A] p-4 transition-colors hover:border-[#737373]"
              >
                <span className="space-y-1">
                  <span className="block text-sm font-medium text-white">{profile.name}</span>
                  <span className="block text-xs text-[#858585]">{profile.detail}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#858585] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
