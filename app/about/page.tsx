import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/ui/section-heading';
import { PrimaryButton } from '@/components/ui/creative-buttons';
import Reveal from '@/components/ui/reveal';
import LineReveal from '@/components/ui/line-reveal';
import Portrait from './portrait';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Full stack developer in Kochi. I build the software small businesses run on: websites, bookings and internal tools. Fixed quote in two days, reply within a day.',
};

/*
 * Kept short on purpose: who I am, proof a visitor can click, and what
 * working together looks like. Every line is a name, a number or a promise.
 */

const headline = 'I build the software small businesses run on.';

const intro = [
  "I'm Afthar, a full stack developer in Kochi. I work at ecogo.ai on FareOS, the booking engine travel agencies use to sell flights.",
  "I studied electronics, not software, and still work like it: take the problem apart, find what's broken, fix that.",
];

const work = [
  {
    name: 'Minnies Tours & Travels',
    line: 'Online bookings, and a panel the owner updates without me.',
    href: 'https://minniestoursandtravels.com',
  },
  {
    name: 'DineNDash',
    line: 'Café guests scan, order and pay from the table.',
    href: 'https://dinedash.food',
  },
  {
    name: 'HRMS',
    line: "One place for a recruitment team's jobs, candidates and shortlists.",
  },
];

const promises = [
  { title: 'Fixed quote in two days', line: 'Scope, price and date in writing.' },
  { title: 'A demo every week', line: 'Working software, not status updates.' },
  { title: 'A month of fixes after launch', line: 'Free.' },
  { title: 'Yours to keep', line: 'Code, domain and accounts in your name.' },
  {
    title: 'Most websites under ₹50,000',
    line: 'Tools and automations quoted on scope.',
  },
  {
    title: 'Reply within a day',
    line: 'Calls or WhatsApp, in English, Malayalam or Hindi.',
  },
];

export default function AboutPage() {
  return (
    <main>
      <section className="shell flex flex-col gap-24 py-28 text-foreground sm:gap-32 sm:py-36">
        <div className="flex flex-col gap-8">
          <SectionHeading as="h1" label="About" />

          {/* Indented from the heading so the statement reads as a pull quote
              rather than another line of the same block. */}
          <LineReveal
            text={headline}
            className="max-w-[18ch] text-balance font-display text-[clamp(2.25rem,6vw,5rem)] leading-[1.02] tracking-tight md:ml-[8%]"
          />
        </div>

        {/* Asymmetric: the text holds a narrow measure on the left while the
            portrait starts inside the same track and lifts above the baseline,
            so it breaks the grid instead of sitting neatly beside it. */}
        <div className="grid gap-y-14 md:grid-cols-12 md:gap-x-8">
          <div className="order-2 flex max-w-md flex-col gap-7 md:col-span-6 md:col-start-1 md:row-start-1 md:self-center">
            {intro.map((text, i) => (
              <Reveal key={text} delay={i * 0.08}>
                <p className="text-lg leading-relaxed text-foreground/75 sm:text-xl">
                  {text}
                </p>
              </Reveal>
            ))}
          </div>

          {/* Leads on phones so a face arrives right after the statement. */}
          <div className="order-1 md:col-span-6 md:col-start-7 md:row-start-1 md:-mt-24 md:-mr-[4%]">
            <Portrait />
          </div>
        </div>

        {/* Proof a visitor can open right now. */}
        <div className="flex flex-col gap-10">
          <Reveal>
            <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] leading-tight tracking-tight">
              Live work
            </h2>
          </Reveal>

          <ul className="border-t border-foreground/15">
            {work.map(({ name, line, href }, i) => {
              const row = (
                <>
                  <span className="font-display text-[clamp(1.5rem,3vw,2.25rem)] leading-tight tracking-tight md:col-span-5">
                    {name}
                  </span>
                  <span className="text-base text-foreground/65 sm:text-lg md:col-span-6">
                    {line}
                  </span>
                  <span className="flex items-center text-xs uppercase tracking-[0.2em] text-foreground/50 md:col-span-1 md:justify-end">
                    {href ? (
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-6 w-6 text-accent transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    ) : (
                      'Private'
                    )}
                  </span>
                </>
              );

              const rowClass =
                'group grid gap-3 py-8 md:grid-cols-12 md:items-baseline md:gap-8';

              // Reveal renders a div, so it goes inside the li: a div as a
              // direct child of ul is invalid markup.
              return (
                <li key={name} className="border-b border-foreground/15">
                  <Reveal delay={i * 0.08}>
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={rowClass}
                      >
                        {row}
                      </a>
                    ) : (
                      <div className={rowClass}>{row}</div>
                    )}
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Everything a client worries about before paying, as plain
            promises: cost, speed, risk, ownership, and whether I answer. */}
        <div className="flex flex-col gap-10">
          <Reveal>
            <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] leading-tight tracking-tight">
              Working with me
            </h2>
          </Reveal>

          <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {promises.map(({ title, line }, i) => (
              <li key={title} className="border-t border-foreground/15 pt-6">
                <Reveal delay={(i % 3) * 0.08} className="flex flex-col gap-2">
                  <h3 className="text-xl font-medium tracking-tight sm:text-2xl">
                    {title}
                  </h3>
                  <p className="text-base text-foreground/60 sm:text-lg">
                    {line}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <Reveal>
          <div className="flex flex-col items-start gap-8">
            <p className="font-display text-[clamp(1.75rem,4vw,3.25rem)] leading-tight">
              Got a project? Tell me about it.
            </p>

            <PrimaryButton label="Start a project" href="/contact" />
          </div>
        </Reveal>
      </section>
    </main>
  );
}
