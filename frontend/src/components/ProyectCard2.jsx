export default function ProjectCard({
  title,
  description,
  image,
  technologies = [],
}) {
  return (
    <article
      className="group overflow-hidden rounded-2xl
                 border border-zinc-800 bg-zinc-900
                 transition-all duration-500
                 hover:-translate-y-2
                 hover:border-green-400
                 hover:shadow-[0_0_30px_rgba(74,222,128,0.15)]"
    >

      {/* IMAGE */}
      <div className="overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-56 w-full object-cover
                     transition-transform duration-700
                     group-hover:scale-110"
        />
      </div>

      {/* CONTENT */}
      <div className="p-6">

        <h3 className="text-xl font-bold text-white">
          {title}
        </h3>

        <p className="mt-3 text-gray-400">
          {description}
        </p>

        {/* TECHNOLOGIES */}
        <div className="mt-5 flex flex-wrap gap-2">

          {technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-green-400/10
                         px-3 py-1 text-xs text-green-400"
            >
              {tech}
            </span>
          ))}

        </div>

      </div>
    </article>
  );
}