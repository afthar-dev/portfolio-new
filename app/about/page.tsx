import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/ui/reveal';
import LineReveal from '@/components/ui/line-reveal';
import Portrait from './portrait';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Full stack developer in Kochi. I build the software small businesses run on: websites, bookings and internal tools. Fixed quote in two days, reply within a day.',
};

/*
 * Built on the three-colour poster pattern: one huge subject, a physical
 * texture, and three colours (burgundy, cream, ink). Lime appears on the
 * call to action and nowhere else, so it is the one thing that stands out.
 * There is one action on the page, offered at the top and again at the end,
 * and the page ends on its most personal moment, the signature.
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
    image: '/images/minnies.png',
  },
  {
    name: 'DineNDash',
    line: 'Café guests scan, order and pay from the table.',
    href: 'https://dinedash.food',
    image: '/images/dinedash.png',
  },
  {
    name: 'HRMS',
    line: "One place for a recruitment team's jobs, candidates and shortlists.",
    image: '/images/hrms-board.png',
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

/** Fine film grain, drawn once as SVG noise and tiled over the colour block. */
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

/** The only lime on the page. Same button at the top and at the end. */
function StartButton() {
  return (
    <Link
      href="/contact"
      className="group inline-flex items-center gap-3 rounded-full bg-lime px-7 py-4 text-sm font-medium uppercase tracking-wide text-ink transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0"
    >
      Start a project
      <ArrowUpRight
        aria-hidden="true"
        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </Link>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] leading-tight tracking-tight">
      {children}
    </h2>
  );
}

export default function AboutPage() {
  return (
    <main>
      {/* The colour block: burgundy, cream type, an ink-and-cream portrait.
          It sits inset as a panel so the fixed header never lands on it. */}
      <section className="shell pt-24 sm:pt-28">
        <div className="relative overflow-hidden rounded-3xl bg-burgundy px-5 pb-10 pt-8 text-cream sm:px-10 sm:pb-14 md:px-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.16] mix-blend-overlay"
            style={{ backgroundImage: GRAIN }}
          />

          <p className="relative text-xs uppercase tracking-[0.25em] text-cream/60">
            About
          </p>

          {/* Name first and biggest, the portrait stands in front of it. */}
          <p
            aria-hidden="true"
            className="font-heading relative mt-4 whitespace-nowrap text-[clamp(3.25rem,14.8vw,17rem)] uppercase leading-[0.8] tracking-tight text-cream"
          >
            Afthar
          </p>

          <div className="relative mt-8 grid gap-10 md:-mt-[5vw] md:grid-cols-12 md:items-end md:gap-8">
            <div className="flex flex-col gap-6 md:order-1 md:col-span-6 md:pb-4">
              <span className="text-sm text-cream/70">
                Full stack developer, Kochi
              </span>
              <LineReveal
                as="h1"
                text={headline}
                className="max-w-[16ch] text-balance font-display text-[clamp(2.25rem,4.6vw,4.25rem)] leading-[1.02] tracking-tight"
              />
              <div className="pt-2">
                <StartButton />
              </div>
            </div>

            <Portrait
              duotone
              priority
              className="md:order-2 md:col-span-5 md:col-start-8"
            />
          </div>
        </div>
      </section>

      <section className="shell flex flex-col gap-24 py-24 text-foreground sm:gap-32 sm:py-32">
        <div className="flex max-w-2xl flex-col gap-6 md:ml-[8%]">
          {intro.map((text, i) => (
            <Reveal key={text} delay={i * 0.08}>
              <p className="text-xl leading-relaxed text-foreground/75 sm:text-2xl">
                {text}
              </p>
            </Reveal>
          ))}
        </div>

        {/* Proof a visitor can open. On hover a preview slides in but stops
            part way, so the eye wants the rest and the row gets clicked. */}
        <div className="flex flex-col gap-10">
          <Reveal>
            <SubHeading>Live work</SubHeading>
          </Reveal>

          <ul className="border-t border-foreground/15">
            {work.map(({ name, line, href, image }, i) => {
              const row = (
                <>
                  <span className="font-display text-[clamp(1.5rem,3vw,2.25rem)] leading-tight tracking-tight md:col-span-4">
                    {name}
                  </span>
                  <span className="text-base text-foreground/65 sm:text-lg md:col-span-5">
                    {line}
                  </span>
                  <span
                    aria-hidden="true"
                    className="relative hidden h-20 overflow-hidden rounded-lg transition-[clip-path] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [clip-path:inset(0_100%_0_0_round_0.5rem)] group-hover:[clip-path:inset(0_30%_0_0_round_0.5rem)] md:col-span-2 md:block"
                  >
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="200px"
                      className="object-cover object-left-top"
                    />
                  </span>
                  <span className="flex items-center text-xs uppercase tracking-[0.2em] text-foreground/45 md:col-span-1 md:justify-end">
                    {href ? (
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-6 w-6 text-foreground/50 transition-[color,transform] duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-foreground"
                      />
                    ) : (
                      'Private'
                    )}
                  </span>
                </>
              );

              const rowClass =
                'group grid gap-3 py-8 md:grid-cols-12 md:items-center md:gap-8';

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
            <SubHeading>Working with me</SubHeading>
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

        {/* The ending is the part people remember, so it is the most
            personal: a signature, then the same single action as the top. */}
        <Reveal>
          <div className="flex flex-col items-start gap-6 border-t border-foreground/15 pt-14">
            <p className="font-display text-[clamp(1.75rem,4vw,3.25rem)] leading-tight">
              Got a project? Tell me about it.
            </p>
            <p
              aria-label="Signed, Afthar"
              className="font-script -mt-2 text-[clamp(3rem,8vw,5.5rem)] leading-none text-foreground/85"
            >
              Afthar
            </p>
            <StartButton />
          </div>
        </Reveal>
      </section>
    </main>
  );
}
