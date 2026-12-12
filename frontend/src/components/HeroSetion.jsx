export default function HeroSection() {
  return (
    <section
      className="
        relative flex min-h-screen items-center
        overflow-hidden bg-zinc-950
        px-6 py-24
      "
    >

      {/* ANIMATED GRID BACKGROUND */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(
              rgba(74,222,128,0.12) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(74,222,128,0.12) 1px,
              transparent 1px
            )
          `,
          backgroundSize: "50px 50px",
        }}
      />

      {/* GLOWING BACKGROUND */}
      <div
        className="
          pointer-events-none absolute right-0 top-1/4
          h-96 w-96 rounded-full
          bg-green-400/15 blur-[120px]
          animate-pulse
        "
      />

      {/* CONTENT */}
      <div className="relative z-10 mx-auto w-full max-w-6xl">

        {/* SMALL INTRODUCTION */}
        <p
          className="
            mb-6 text-sm font-semibold uppercase
            tracking-[0.3em] text-green-400
            animate-[fadeUp_0.8s_ease-out_both]
          "
        >
          Engineering • Automation • Software
        </p>

        {/* MAIN TITLE */}
        <h1
          className="
            max-w-4xl text-5xl font-extrabold
            leading-tight text-white
            md:text-7xl
            animate-[fadeUp_1s_ease-out_both]
          "
        >
          Engineering
          <br />

          <span
            className="
              bg-gradient-to-r
              from-green-300 via-green-400 to-emerald-600
              bg-clip-text text-transparent
            "
          >
            Innovative Solutions
          </span>
        </h1>

        {/* DESCRIPTION */}
        <p
          className="
            mt-8 max-w-2xl text-lg
            leading-relaxed text-gray-400
            animate-[fadeUp_1.2s_ease-out_both]
          "
        >
          I'm a computer engineer specializing in industrial
          automation, robotics, and software development.

          I transform complex engineering challenges
          into practical, innovative solutions.
        </p>

        {/* BUTTONS */}
        <div
          className="
            mt-10 flex flex-wrap gap-5
            animate-[fadeUp_1.4s_ease-out_both]
          "
        >

          <a
            href="#projects"
            className="
              rounded-xl bg-green-400 px-8 py-4
              font-semibold text-black
              transition-all duration-300
              hover:-translate-y-1
              hover:bg-green-300
              hover:shadow-[0_0_30px_rgba(74,222,128,0.4)]
            "
          >
            Explore Projects →
          </a>

          <a
            href="#contact"
            className="
              rounded-xl border border-zinc-700
              px-8 py-4 font-semibold text-white
              transition-all duration-300
              hover:border-green-400
              hover:text-green-400
            "
          >
            Contact Me
          </a>

        </div>

      </div>

      {/* FLOATING DECORATIVE ELEMENT */}
      <div
        className="
          pointer-events-none absolute bottom-20 right-20
          hidden h-40 w-40 rounded-full
          border border-green-400/30
          shadow-[0_0_80px_rgba(74,222,128,0.1)]
          animate-[float_6s_ease-in-out_infinite]
          lg:block
        "
      />

    </section>
  );
}