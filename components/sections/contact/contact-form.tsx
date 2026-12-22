'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Check } from 'lucide-react';
import { PrimaryButton } from '@/components/ui/creative-buttons';
import { email as fallbackEmail } from './contact-data';

/*
 * One question at a time instead of one long form. Every extra field on
 * screen is a reason to leave, so the visitor only ever sees one, and the
 * order runs from easiest to most committal: two taps first, then a few
 * words about the project, and only at the end a name and email. By then
 * they have already put something in, and most people finish what they
 * start.
 *
 * The payload is unchanged (name, email, projectType, budget, message), so
 * the API route and the Make scenario behind it keep working as they are.
 */

/** `value` is what the sheet already records; `label` is what people read. */
const needs = [
  { label: 'A website', value: 'Web design & development' },
  { label: 'An app or internal tool', value: 'Full stack software' },
  { label: 'An automation or AI agent', value: 'AI automations' },
  { label: 'Something else', value: 'Something else' },
];

const budgets = [
  'Under ₹50,000',
  '₹50,000 to ₹2 lakh',
  '₹2 lakh to ₹5 lakh',
  '₹5 lakh or more',
  'Not sure yet',
];

const QUESTIONS = [
  'What do you need?',
  "What's your budget?",
  'Tell me a bit about it.',
  'Where should I reply?',
];

type Status = 'idle' | 'sending' | 'sent' | 'error';

interface Answers {
  projectType: string;
  budget: string;
  message: string;
  name: string;
  email: string;
}

const EMPTY: Answers = {
  projectType: '',
  budget: '',
  message: '',
  name: '',
  email: '',
};

const fieldClass =
  'w-full border-b border-foreground/20 bg-transparent py-3 text-lg outline-none transition-colors placeholder:text-foreground/35 focus:border-accent sm:text-xl';

const labelClass = 'text-xs uppercase tracking-[0.2em] text-foreground/45';

const EASE = [0.22, 1, 0.36, 1] as const;

interface ChoicesProps {
  options: { label: string; value: string }[];
  selected: string;
  onPick: (value: string) => void;
  columns?: string;
}

/** Big tap targets that answer and move on in one press. */
function Choices({ options, selected, onPick, columns = '' }: ChoicesProps) {
  return (
    <div role="radiogroup" className={`grid gap-3 ${columns}`}>
      {options.map(({ label, value }) => {
        const isOn = selected === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={isOn}
            onClick={() => onPick(value)}
            className={`group flex min-h-16 items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left text-lg transition-[border-color,background-color,transform] duration-300 active:scale-[0.99] sm:text-xl ${
              isOn
                ? 'border-accent bg-accent/10'
                : 'border-foreground/15 hover:border-foreground/40'
            }`}
          >
            {label}
            <span
              aria-hidden="true"
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                isOn
                  ? 'border-accent bg-accent text-background'
                  : 'border-foreground/25'
              }`}
            >
              {isOn && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default function ContactForm() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>(EMPTY);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();
  const heading = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  // Move focus to the new question so keyboard and screen reader users
  // land on it, but not on first load, where it would yank the page.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    heading.current?.focus({ preventScroll: true });
  }, [step, status]);

  const set = (key: keyof Answers, value: string) =>
    setAnswers((current) => ({ ...current, [key]: value }));

  const pick = (key: 'projectType' | 'budget', value: string) => {
    set(key, value);
    // Go to a fixed step rather than "one more": a double tap fires this
    // twice, and counting up would skip the next question.
    const next = step + 1;
    // A short beat so the tick registers before the question changes.
    window.setTimeout(() => setStep(next), reduceMotion ? 0 : 220);
  };

  const next = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStep((s) => s + 1);
  };

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const honeypot = new FormData(event.currentTarget).get('company') ?? '';

    setStatus('sending');
    setError(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...answers, company: honeypot }),
      });
      const result = await response.json();

      if (!response.ok) throw new Error(result.error ?? 'Something went wrong.');

      setStatus('sent');
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    }
  }

  const slide = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, x: 28 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -28 },
        transition: { duration: 0.35, ease: EASE },
      };

  if (status === 'sent') {
    return (
      <motion.div
        {...(reduceMotion
          ? {}
          : {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.5, ease: EASE },
            })}
        className="flex flex-col items-start gap-4 rounded-3xl border border-foreground/15 p-8 sm:p-12"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-background">
          <Check aria-hidden="true" className="h-7 w-7" strokeWidth={3} />
        </span>
        <h2
          ref={heading}
          tabIndex={-1}
          className="font-display text-[clamp(1.75rem,4vw,3rem)] leading-tight outline-none"
        >
          All done. I&apos;ll reply within a day.
        </h2>
        <p className="text-lg text-foreground/60">
          If it&apos;s urgent, email{' '}
          <a href={`mailto:${fallbackEmail}`} className="underline">
            {fallbackEmail}
          </a>
          .
        </p>
      </motion.div>
    );
  }

  return (
    <div className="flex flex-col gap-10 rounded-3xl border border-foreground/15 p-6 sm:p-10 md:p-12">
      {/* Progress: the finish always looks close, which keeps people going. */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <p aria-live="polite" className={labelClass}>
            Question {step + 1} of {QUESTIONS.length}
          </p>
          {step > 0 && (
            <button
              type="button"
              onClick={() => setStep((s) => s - 1)}
              className="flex min-h-11 items-center gap-2 text-sm text-foreground/60 transition-colors hover:text-foreground"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              Back
            </button>
          )}
        </div>
        <div aria-hidden="true" className="grid grid-cols-4 gap-2">
          {QUESTIONS.map((q, i) => (
            <span
              key={q}
              className={`h-1 rounded-full transition-colors duration-500 ${
                i <= step ? 'bg-accent' : 'bg-foreground/15'
              }`}
            />
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={step} {...slide} className="flex flex-col gap-8">
          <h2
            ref={heading}
            tabIndex={-1}
            className="font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.05] tracking-tight outline-none"
          >
            {QUESTIONS[step]}
          </h2>

          {step === 0 && (
            <Choices
              options={needs}
              selected={answers.projectType}
              onPick={(v) => pick('projectType', v)}
              columns="sm:grid-cols-2"
            />
          )}

          {step === 1 && (
            <Choices
              options={budgets.map((b) => ({ label: b, value: b }))}
              selected={answers.budget}
              onPick={(v) => pick('budget', v)}
              columns="sm:grid-cols-2 lg:grid-cols-3"
            />
          )}

          {step === 2 && (
            <form onSubmit={next} className="flex flex-col gap-8">
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className={labelClass}>
                  What should it do, and roughly when do you need it?
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  maxLength={4000}
                  autoFocus
                  value={answers.message}
                  onChange={(e) => set('message', e.target.value)}
                  placeholder="A booking site for my clinic, live by March."
                  className={`${fieldClass} resize-none`}
                />
              </div>
              <div>
                <PrimaryButton type="submit" label="Next" />
              </div>
            </form>
          )}

          {step === 3 && (
            <form onSubmit={send} className="flex flex-col gap-8">
              <div className="grid gap-8 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className={labelClass}>
                    Your name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    maxLength={100}
                    autoComplete="name"
                    autoFocus
                    value={answers.name}
                    onChange={(e) => set('name', e.target.value)}
                    className={fieldClass}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className={labelClass}>
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    maxLength={200}
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={answers.email}
                    onChange={(e) => set('email', e.target.value)}
                    className={fieldClass}
                  />
                </div>
              </div>

              {/* Honeypot: hidden from people, tempting to bots. */}
              <div aria-hidden="true" className="absolute left-[-9999px]">
                <label htmlFor="company">Company</label>
                <input
                  id="company"
                  name="company"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="flex flex-wrap items-center gap-6">
                <PrimaryButton
                  type="submit"
                  disabled={status === 'sending'}
                  label={status === 'sending' ? 'Sending…' : 'Send'}
                />
                {status === 'error' && error && (
                  <p role="alert" className="text-sm text-foreground/70">
                    {error}
                  </p>
                )}
              </div>
            </form>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
