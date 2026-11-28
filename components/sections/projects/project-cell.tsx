import { ArrowUpRight } from 'lucide-react';
import { allProjects, hostOf, type GalleryProject } from './projects-data';
import ProjectFrame from './project-frame';

interface ProjectCellProps {
  project: GalleryProject;
  className?: string;
  ref?: React.Ref<HTMLDivElement>;
}

/**
 * One gallery tile. The pair drives `--cell-width` on this wrapper as the
 * cursor moves, but that variable is only read from `md` up: below that the
 * cell is full width no matter what JavaScript last wrote.
 */
export default function ProjectCell({
  project,
  className = 'w-full md:w-[var(--cell-width,50%)]',
  ref,
}: ProjectCellProps) {
  const { name, description, year, image, href, frame, status, stack } =
    project;

  const body = (
    <>
      <ProjectFrame
        src={image}
        alt={`${name}, ${description}`}
        frame={frame}
        host={hostOf(href)}
        status={status}
        sizes="(max-width: 768px) 100vw, 66vw"
        priority={name === allProjects[0].name}
      />

      <div className="mt-4 flex flex-col gap-1.5">
        <h3 className="font-heading flex items-center gap-2 text-lg uppercase tracking-tight text-foreground sm:text-xl">
          {name}
          {href && (
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          )}
        </h3>
        <p className="max-w-[46ch] text-sm text-foreground/60">{description}</p>

        <div className="mt-1 flex flex-wrap items-center gap-1.5">
          {stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-foreground/15 px-2.5 py-0.5 text-[11px] text-foreground/70"
            >
              {tech}
            </span>
          ))}
          <span className="ml-1 text-xs uppercase tracking-[0.2em] text-foreground/40">
            {year}
          </span>
        </div>
      </div>
    </>
  );

  return (
    <div ref={ref} className={className}>
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="group block"
        >
          {body}
        </a>
      ) : (
        <div className="group">{body}</div>
      )}
    </div>
  );
}
