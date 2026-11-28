"use client";

import { useRef, useState, type MouseEvent } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import SectionHeading from "@/components/ui/section-heading";
import { SecondaryButton } from "@/components/ui/creative-buttons";
import { useMediaQuery } from "@/lib/use-media-query";
import ProjectRow from "./project-row";
import ProjectFrame from "./project-frame";
import { featuredProjects, hostOf, moreProjectsHref } from "./projects-data";

/** Preview follows the cursor with a little lag so it feels carried. */
const FOLLOW = { stiffness: 300, damping: 30, mass: 0.5 };
const EASE = [0.22, 1, 0.36, 1] as const;

export default function Projects() {
  // Hover-to-reveal has no equivalent on touch, so smaller layouts show the
  // images outright rather than hiding them behind an interaction.
  const hoverable = useMediaQuery("(min-width: 768px)");
  const reduceMotion = useReducedMotion();
  // A cursor-following card is motion by definition: under reduced motion the
  // rows fall back to the small image that opens in place.
  const floating = hoverable && !reduceMotion;

  const list = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  // Keeps the last row shown while the card scales away, so it does not
  // jump back to the first project on the way out.
  const [shown, setShown] = useState(0);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const followX = useSpring(x, FOLLOW);
  const followY = useSpring(y, FOLLOW);

  // Positioned inside the list rather than `fixed`: an ancestor with a
  // transform (the page transition) would otherwise move the fixed origin.
  const onMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const box = list.current?.getBoundingClientRect();
    if (!box) return;
    x.set(event.clientX - box.left);
    y.set(event.clientY - box.top);
  };

  return (
    <section
      id="projects"
      className="shell flex flex-col gap-12 py-28 text-foreground sm:gap-16 sm:py-36"
    >
      {/* Stacked on phones: side by side there is not enough room for the
          heading and the button without the button crowding the letters. */}
      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <SectionHeading label="Featured Projects" />
        <SecondaryButton
          label="View more projects"
          href={moreProjectsHref}
          className="sm:self-start"
        />
      </div>

      <div
        ref={list}
        onMouseMove={floating ? onMouseMove : undefined}
        className="relative flex flex-col border-t border-foreground/15"
      >
        {featuredProjects.map((project, i) => (
          <ProjectRow
            key={project.title1}
            {...project}
            inline={!hoverable ? "open" : floating ? "off" : "hover"}
            onHoverChange={(hovered) => {
              if (hovered) setShown(i);
              setActive((current) =>
                hovered ? i : current === i ? null : current,
              );
            }}
          />
        ))}

        {floating && (
          <motion.div
            aria-hidden="true"
            style={{ x: followX, y: followY }}
            className="pointer-events-none absolute left-0 top-0 z-20"
          >
            <motion.div
              initial={false}
              animate={
                active === null
                  ? { scale: 0, opacity: 0 }
                  : { scale: 1, opacity: 1 }
              }
              transition={{ duration: 0.4, ease: EASE }}
              className="w-[clamp(280px,30vw,440px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]"
            >
              {/* Every frame is stacked in one strip; moving between rows
                  slides the strip instead of swapping images. */}
              <div className="aspect-[3/2] overflow-hidden">
                <motion.div
                  animate={{ y: `${-shown * 100}%` }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="h-full"
                >
                  {featuredProjects.map((project) => (
                    <ProjectFrame
                      key={project.title1}
                      src={project.image}
                      alt=""
                      frame={project.frame}
                      host={hostOf(project.href)}
                      status={project.status}
                      sizes="440px"
                    />
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
