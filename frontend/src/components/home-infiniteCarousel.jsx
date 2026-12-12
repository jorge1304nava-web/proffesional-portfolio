import { ArrowRight, ArrowLeft, } from "lucide-react"
import { useEffect, useRef, useState } from "react";

const TRANSITION_MS = 500;

export default function InfiniteCarousel({ projects = [] }) {
  const [visibleCount, setVisibleCount] = useState(3);
  const [index, setIndex] = useState(0);
  const [animated, setAnimated] = useState(true);

  const isMoving = useRef(false);
  const timerRef = useRef(null);

  // Responsive: 1, 2 or 3 visible cards
  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth < 640) {
        setVisibleCount(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };

    updateVisibleCount();

    window.addEventListener("resize", updateVisibleCount);

    return () => {
      window.removeEventListener("resize", updateVisibleCount);
    };
  }, []);

  // Clone cards on both ends for seamless looping
  const loopCount = Math.min(visibleCount, projects.length);

  const extendedProjects =
    projects.length > 0
      ? [
          ...projects.slice(-loopCount),
          ...projects,
          ...projects.slice(0, loopCount),
        ]
      : [];

  // Start at the first real project
  useEffect(() => {
    clearTimeout(timerRef.current);
    isMoving.current = false;
    setAnimated(false);
    setIndex(loopCount);
  }, [loopCount, projects.length]);

  const move = (direction) => {
    if (isMoving.current || projects.length <= 1) return;

    isMoving.current = true;
    setAnimated(true);

    setIndex((previous) => previous + direction);
  };

  const next = () => move(1);
  const previous = () => move(-1);

  // Reset position when reaching cloned cards
  const handleTransitionEnd = (event) => {
    if (event.target !== event.currentTarget) return;
    if (event.propertyName !== "transform") return;

    if (index >= projects.length + loopCount) {
      setAnimated(false);
      setIndex(loopCount);
    } else if (index < loopCount) {
      setAnimated(false);
      setIndex(projects.length + index);
    }

    // Allow the browser to apply the instant reset
    // before enabling the next animation.
    clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      isMoving.current = false;
    }, 30);
  };

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  if (!projects.length) return null;

  const gap = 24;

  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-panel p-8 text-main shadow-2xl md:p-12">

      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-12 flex items-end justify-between gap-6">

          <div>
            <p className="mb-3 font-semibold uppercase tracking-[0.3em] text-lime">
              Engineering & Technology
            </p>

            <h2 className="text-3xl font-bold text-text-main md:text-5xl">
              Featured Projects
            </h2>
          </div>

          {/* ARROWS */}
          <div className="flex gap-3">

            <button
              onClick={previous}
              aria-label="Previous project"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-lime-200 bg-zinc-900 text-white transition-all duration-300 hover:border-lime-400 hover:bg-lime-400 hover:text-black"
            >
              <ArrowLeft/>
            </button>

            <button
              onClick={next}
              aria-label="Next project"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-lime-200 bg-zinc-900 text-white transition-all duration-300 hover:border-green-400 hover:bg-lime-400 hover:text-black"
            >
              <ArrowRight/>
            </button>

          </div>
        </div>

        {/* CAROUSEL VIEWPORT */}
        <div className="overflow-hidden">

          <div
            onTransitionEnd={handleTransitionEnd}
            className="flex"
            style={{
              gap: `${gap}px`,

              transform: `translateX(
                calc(
                  -${index} * (
                    (100% - ${(visibleCount - 1) * gap}px)
                    / ${visibleCount}
                    + ${gap}px
                  )
                )
              )`,

              transition: animated
                ? `transform ${TRANSITION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`
                : "none",
            }}
          >

            {extendedProjects.map((project, i) => (

              <div
                key={`${project.id}-${i}`}
                className="group relative shrink-0 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 transition-[border-color,box-shadow] duration-500 hover:border-green-400 hover:shadow-[0_0_35px_rgba(74,222,128,0.18)]"
                style={{
                  width: `calc(
                    (100% - ${(visibleCount - 1) * gap}px)
                    / ${visibleCount}
                  )`,
                }}
              >

                {/* IMAGE */}
                <div className="relative h-56 overflow-hidden">

                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />

                  <span className="absolute bottom-4 left-5 rounded-full border border-green-400/40 bg-black/60 px-3 py-1 text-xs text-green-400 backdrop-blur-md">
                    {project.category}
                  </span>

                </div>

                {/* CONTENT */}
                <div className="p-6">

                  <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-green-400">
                    {project.title}
                  </h3>

                  <p className="mt-3 min-h-16 text-sm leading-relaxed text-gray-400">
                    {project.description}
                  </p>

                  {/* TECHNOLOGIES */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-green-400/10 px-3 py-1 text-xs text-green-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* LINK */}
                  {project.link && (
                    <a
                      href={project.link}
                      className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-white transition-all duration-300 hover:gap-4 hover:text-green-400"
                    >
                      Explore Project <span>↗</span>
                    </a>
                  )}

                </div>

              </div>
            ))}

          </div>
        </div>

        {/* DECORATIVE LINE */}
        <div className="mt-12 h-px w-full bg-gradient-to-r from-transparent via-green-400/30 to-transparent" />

      </div>
    </section>
  );
}