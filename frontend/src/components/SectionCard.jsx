function SectionCard({ title, subtitle, children, className = "" }) {
  return (
    <section
      className={`
        rounded-3xl
        border border-white/10
        bg-panel
        mb-8 p-6 md:p-8
        shadow-xl
        transition-all duration-300
        hover:border-lime/30
        ${className}
      `}
    >
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-bold text-white">
            {title}
          </h2>

          <span className="hidden h-0.5 w-14 bg-lime sm:block" />
        </div>

        {subtitle && (
          <span className="text-xs uppercase tracking-widest text-muted">
            {subtitle}
          </span>
        )}
      </div>

      {children}
    </section>
  )
}

export default SectionCard