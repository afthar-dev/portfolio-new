import Image from 'next/image';
import type { ProjectFrame as FrameKind, ProjectStatus } from './projects-data';

interface ProjectFrameProps {
  src: string;
  alt: string;
  frame: FrameKind;
  /** Address bar text for the browser frame. */
  host?: string;
  status?: ProjectStatus;
  sizes: string;
  /** Load at once: for the first card, which is the largest paint on the page. */
  priority?: boolean;
  className?: string;
}

/**
 * One way of presenting every project picture, so screenshots from different
 * apps and photographs still read as a set.
 *
 * Screenshots sit in a browser window on a soft panel, lifted from the bottom
 * edge so the window runs off the card (the framed-screenshot pattern used on
 * most studio work pages). Photographs fill the card. The `group` hover lifts
 * the window or eases the photo in, so the card answers the cursor without
 * moving its layout.
 */
export default function ProjectFrame({
  src,
  alt,
  frame,
  host,
  status,
  sizes,
  priority = false,
  className = '',
}: ProjectFrameProps) {
  return (
    <div
      className={`relative aspect-[3/2] w-full overflow-hidden rounded-2xl bg-foreground/[0.06] ${className}`}
    >
      {frame === 'browser' ? (
        <div className="absolute inset-x-[7%] top-[10%] -bottom-px flex flex-col overflow-hidden rounded-t-xl border border-b-0 border-foreground/10 bg-background shadow-[0_30px_70px_-25px_rgba(0,0,0,0.55)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2">
          <div className="flex h-7 shrink-0 items-center gap-1.5 border-b border-foreground/10 px-3">
            <span className="h-2 w-2 rounded-full bg-foreground/20" />
            <span className="h-2 w-2 rounded-full bg-foreground/20" />
            <span className="h-2 w-2 rounded-full bg-foreground/20" />
            {host && (
              <span className="mx-auto max-w-[60%] truncate rounded-full bg-foreground/[0.06] px-3 py-0.5 text-[10px] leading-none text-foreground/50">
                {host}
              </span>
            )}
          </div>
          <div className="relative flex-1">
            <Image
              src={src}
              alt={alt}
              fill
              sizes={sizes}
              priority={priority}
              // Apps put their navigation on the left, so any crop comes
              // off the right edge instead.
              className="object-cover object-left-top"
            />
          </div>
        </div>
      ) : frame === 'phone' ? (
        // A phone standing in the panel and running off its bottom edge, so
        // the top of the conversation is what shows.
        <div className="absolute left-1/2 top-[8%] w-[38%] -translate-x-1/2 rounded-[1.75rem] bg-[#0b0b0b] p-[1.4%] shadow-[0_30px_70px_-25px_rgba(0,0,0,0.6)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2">
          <div className="relative aspect-[390/844] overflow-hidden rounded-[1.45rem]">
            <Image
              src={src}
              alt={alt}
              fill
              sizes={sizes}
              priority={priority}
              className="object-cover object-top"
            />
          </div>
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
      )}

      {status && (
        <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-background/85 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.15em] text-foreground backdrop-blur-sm">
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${
              status === 'Live' ? 'bg-accent' : 'bg-foreground/40'
            }`}
          />
          {status}
        </span>
      )}
    </div>
  );
}
