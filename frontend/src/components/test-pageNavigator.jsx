function PageNavigator({ sections }) {
  return (
    <nav className="
      sticky top-20 z-40
      bg-surface/90 backdrop-blur-lg
      border border-primary/20
      rounded-xl p-4 my-6
    ">
      <div className="flex flex-wrap justify-center gap-6">

        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className="
              text-text-muted
              hover:text-primary
              hover:scale-105
              transition-all duration-300
              font-code text-sm
            "
          >
            {section.title}
          </a>
        ))}

      </div>
    </nav>
  );
}

export default PageNavigator;