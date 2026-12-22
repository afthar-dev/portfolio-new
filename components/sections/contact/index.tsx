import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/ui/section-heading';
import { channels, email } from './contact-data';
import ContactForm from './contact-form';

export default function Contact() {
  return (
    <section
      id="contact"
      className="shell flex min-h-screen flex-col justify-center gap-12 py-32 text-foreground sm:gap-16"
    >
      <div className="flex flex-col gap-5">
        {/* This section is the whole of /contact, so its heading is the page's
            top level rather than a section under one. */}
        <SectionHeading as="h1" label="Contact" />
        <p className="max-w-2xl text-lg text-foreground/60 sm:text-xl">
          Four quick questions. I reply to everything, usually within a day.
        </p>
      </div>

      {/* The form is the one thing to do here, so it comes first and
          nothing above it competes for the click. */}
      <ContactForm />

      {/* Kept for people who would rather just mail, but quieter than the
          form so it reads as the alternative, not a second choice to weigh. */}
      <div className="grid gap-10 border-t border-foreground/15 pt-10 md:grid-cols-12 md:gap-8">
        <div className="flex flex-col gap-3 md:col-span-5">
          <p className="text-xs uppercase tracking-[0.2em] text-foreground/45">
            Prefer email?
          </p>
          <Link
            href={`mailto:${email}`}
            className="group flex flex-wrap items-center gap-2 font-display text-[clamp(1.5rem,3vw,2.25rem)] leading-tight tracking-tight transition-colors duration-300 hover:text-accent"
          >
            <span className="break-all">{email}</span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-6 w-6 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>

        <ul className="flex flex-col md:col-span-7">
          {channels.map(({ label, value, href }) => {
            const external = href.startsWith('http');
            return (
              <li key={label}>
                <Link
                  href={href}
                  className="group flex items-center justify-between gap-6 border-b border-foreground/15 py-5 transition-colors duration-300 hover:text-accent"
                  {...(external && {
                    target: '_blank',
                    rel: 'noopener noreferrer',
                  })}
                >
                  <span className="text-xs uppercase tracking-[0.2em] text-foreground/50">
                    {label}
                  </span>
                  <span className="flex items-center gap-2 text-base sm:text-lg">
                    {value}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
