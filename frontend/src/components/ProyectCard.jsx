import { ArrowUpRight, ArrowRight } from "lucide-react"

function ProjectCard({
  title,
  description,
  image,
  technologies = [],
  link
}) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-white/10 bg-panel shadow-xl transition-all mb-4 duration-300 hover:border-lime/40">

      <div className="grid h-full md:grid-cols-[40%_60%]">

        {/* Project image */}
        <div className="relative min-h-64 overflow-hidden">

          <img
            src={image}
            alt={title}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />

        </div>

        {/* Project information */}
        <div className="flex flex-col justify-between p-7">

          <div>

            <div className="mb-3 flex items-center justify-between">

              <span className="text-xs font-semibold uppercase tracking-widest text-lime">
                Featured Project
              </span>

              <ArrowUpRight size={22} className="text-muted" />

            </div>

            <h3 className="font-heading text-2xl font-bold">
              {title}
            </h3>

            <p className="mt-3 text-sm leading-6 text-muted">
              {description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">

              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/80"
                >
                  {technology}
                </span>
              ))}

            </div>

          </div>

          {link && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex w-fit items-center gap-3 rounded-xl bg-lime px-5 py-3 text-sm font-semibold text-ink transition-all hover:bg-white"
            >
              View Project
              <ArrowRight size={18} />
            </a>
          )}

        </div>

      </div>

    </article>
  )
}

export default ProjectCard