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
    'Full stack developer in Kochi. I build websites, booking systems and internal tools for small businesses. Live work you can try, a fixed quote within two days, and a reply within a day.',
};

/*
 * The page is written for someone deciding whether to hire, so it runs in
 * the order they need answers: what I build and for whom, who I am, proof
 * they can click, what they get, how it runs, the questions people ask
 * before paying, then one way to start.
 */

const headline =
  'I build websites, booking systems and internal tools for small businesses.';

const intro = [
  "I'm Afthar, a full stack developer in Kochi. I work at ecogo.ai on FareOS, the booking engine travel agencies use to search fares, book tickets and settle payments.",
  "Most of my clients are small teams without a developer of their own. A travel company that wanted bookings online. A recruitment team running hiring out of spreadsheets. You talk to me from the first call to launch, and I'm the one writing the code.",
  'I studied electronics, not software. My final-year project was a napkin dispenser with a circuit board I designed, a card reader and UPI payments. It taught me to take a problem apart before writing anything, and I still work that way.',
];

const work = [
  {
    name: 'Minnies Tours & Travels',
    line: 'A travel booking site, with an admin panel the owner uses to update packages, destinations and cabs.',
    href: 'https://minniestoursandtravels.com',
  },
  {
    name: 'DineNDash',
    line: 'QR ordering for cafés. Guests scan, order and pay at the table, the kitchen gets the ticket, and the counter calls the token.',
    href: 'https://dinedash.food',
  },
  {
    name: 'HRMS for a recruitment client',
    line: 'Job posts, candidate tracking and shortlists in one place, with separate access for owners, admins and recruiters.',
  },
];

const offers = [
  {
    title: 'A website that brings in enquiries',
    line: 'Fast, easy to find on Google, and easy for you to edit after handover.',
  },
  {
    title: 'Bookings and payments',
    line: 'Customers book and pay online, and you get the order instead of a phone call.',
  },
  {
    title: 'Tools for your team',
    line: 'Admin panels, HRMS and CRM built around how your team already works.',
  },
  {
    title: 'Automations and AI agents',
    line: 'Leads routed, follow-ups sent, calls and WhatsApp messages answered, without anyone doing it by hand.',
  },
];

/* Labelled by when it happens rather than numbered, so the list reads as a
   timeline a client can plan around. */
const steps = [
  {
    when: 'Day one',
    title: 'A 20-minute call',
    line: "You tell me what's slowing you down. I tell you honestly whether I'm the right person.",
  },
  {
    when: 'Within two days',
    title: 'A fixed quote',
    line: 'A written scope, price and timeline, so you know the total before anything starts.',
  },
  {
    when: 'Every week',
    title: 'Something to see',
    line: 'Working software you can click through, not progress reports.',
  },
  {
    when: 'After launch',
    title: 'A month of fixes',
    line: 'I deploy it, hand over the code and logins, and fix anything that comes up for a month.',
  },
];

const answers = [
  {
    q: 'What does it cost?',
    a: 'Most small websites come in under ₹50,000. Tools and automations depend on scope, and you get a fixed quote before anything starts.',
  },
  {
    q: 'Who owns the code?',
    a: 'You do. The code, the domain and the accounts are in your name from day one.',
  },
  {
    q: 'Do you work outside Kerala?',
    a: 'Yes. Most of the work happens over calls and WhatsApp, in English, Malayalam or Hindi.',
  },
];

const facts = [
  ['Based in', 'Kochi, Kerala'],
  ['Currently', 'Full Stack Developer, ecogo.ai'],
  ['Studied', 'Electronics & Communication'],
  ['Replies', 'Within a day'],
];

/** Subsection title: smaller than the page heading, same display face. */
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
      <section className="shell flex flex-col gap-24 py-28 text-foreground sm:gap-32 sm:py-36">
        <div className="flex flex-col gap-8">
          <SectionHeading as="h1" label="About" />

          {/* Indented from the heading so the statement reads as a pull quote
              rather than another line of the same block. */}
          <LineReveal
            text={headline}
            className="max-w-[24ch] font-display text-[clamp(2rem,5vw,4rem)] leading-[1.05] tracking-tight md:ml-[8%]"
          />
        </div>

        {/* Asymmetric: the text holds a narrow measure on the left while the
            portrait starts inside the same track and lifts above the baseline,
            so it breaks the grid instead of sitting neatly beside it. */}
        <div className="grid gap-y-14 md:grid-cols-12 md:gap-x-8">
          <div className="order-2 flex max-w-md flex-col gap-7 md:col-span-6 md:col-start-1 md:row-start-1 md:pt-16">
            {intro.map((text, i) => (
              <Reveal key={text} delay={i * 0.08}>
                <p className="text-lg leading-relaxed text-foreground/70 sm:text-xl">
                  {text}
                </p>
              </Reveal>
            ))}
          </div>

          {/* Leads on phones so a face arrives right after the statement. On
              md+ it shares row 1 with the text and starts inside its track, so
              the two overlap instead of sitting in tidy columns. */}
          <div className="order-1 md:col-span-6 md:col-start-6 md:row-start-1 md:-mt-24 md:-mr-[4%]">
            <Portrait />
          </div>
        </div>

        {/* Proof before promises: things a visitor can open right now. */}
        <div className="flex flex-col gap-10">
          <Reveal>
            <SubHeading>Work you can try today</SubHeading>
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
                  <span className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-foreground/50 md:col-span-1 md:justify-end">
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

        <div className="flex flex-col gap-10">
          <Reveal>
            <SubHeading>What I can take off your plate</SubHeading>
          </Reveal>

          <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
            {offers.map(({ title, line }, i) => (
              <Reveal key={title} delay={(i % 2) * 0.08}>
                <div className="flex flex-col gap-3 border-t border-foreground/15 pt-6">
                  <h3 className="text-xl font-medium tracking-tight sm:text-2xl">
                    {title}
                  </h3>
                  <p className="max-w-[44ch] text-base text-foreground/65 sm:text-lg">
                    {line}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-10">
          <Reveal>
            <SubHeading>How a project runs</SubHeading>
          </Reveal>

          <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ when, title, line }, i) => (
              <li key={title} className="border-t border-foreground/15 pt-6">
                <Reveal delay={i * 0.08} className="flex flex-col gap-3">
                  <span className="text-xs uppercase tracking-[0.2em] text-accent">
                    {when}
                  </span>
                  <h3 className="text-xl font-medium tracking-tight">{title}</h3>
                  <p className="text-base text-foreground/65">{line}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-col gap-10">
          <Reveal>
            <SubHeading>Straight answers</SubHeading>
          </Reveal>

          <dl className="border-t border-foreground/15">
            {/* Reveal's div is the dt/dd group itself, which dl allows. */}
            {answers.map(({ q, a }, i) => (
              <Reveal
                key={q}
                delay={i * 0.08}
                className="grid gap-3 border-b border-foreground/15 py-7 md:grid-cols-12 md:gap-8"
              >
                <dt className="text-lg font-medium sm:text-xl md:col-span-5">
                  {q}
                </dt>
                <dd className="max-w-[52ch] text-base text-foreground/65 sm:text-lg md:col-span-7">
                  {a}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>

        {/* Wide strip: four facts on a single rule, the quick read for anyone
            who skipped everything above. */}
        <Reveal>
          <dl className="grid grid-cols-1 border-t border-foreground/15 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map(([label, value]) => (
              <div
                key={label}
                className="flex flex-col gap-2 border-b border-foreground/15 py-6 sm:pr-8 lg:border-b-0"
              >
                <dt className="text-xs uppercase tracking-[0.2em] text-foreground/45">
                  {label}
                </dt>
                <dd className="text-base sm:text-lg">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal>
          <div className="flex flex-col items-start gap-8">
            <p className="max-w-2xl font-display text-[clamp(1.5rem,3.5vw,2.75rem)] leading-tight">
              Have something in mind? Tell me about it. I reply within a day.
            </p>

            <PrimaryButton label="Start a project" href="/contact" />
          </div>
        </Reveal>
      </section>
    </main>
  );
}
