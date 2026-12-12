import { Mail, Phone } from "lucide-react"

function ProfileCard() {
  const email = "jorge1304nava@gmail.com"
  const phone = "+34 630 39 41 27"

  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 mb-8 bg-panel shadow-xl">

      <div className="grid h-full md:grid-cols-[38%_62%]">

        {/* Photograph */}
        <div className="relative min-h-72 overflow-hidden">
          <img
            src="/public/profile.png"
            alt="Professional portrait"
            className="absolute inset-0 h-full w-full object-cover grayscale transition-all duration-500 hover:grayscale-0"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
        </div>

        {/* Personal information */}
        <div className="flex flex-col justify-center p-7">

          <div className="mb-4 flex items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-muted">
              Engineering Portfolio
            </span>

            <span className="h-0.5 w-12 bg-lime" />
          </div>

          <h1 className="font-heading text-3xl font-bold leading-tight md:text-4xl">
            Jorge Navacerrada
          </h1>

          <h2 className="mt-3 text-lg font-semibold text-lime">
            Automation & Engineered Solutions
          </h2>

          <p className="mt-5 text-sm leading-7 text-muted">
            Designing and implementing intelligent solutions
            that connect industrial automation, robotics
            and software development.
          </p>

          <div className="mt-7 space-y-3">

            <a
              href={`mailto:${email}`}
              className="flex items-center gap-3 text-sm transition-colors hover:text-lime"
            >
              <Mail size={18} className="text-lime" />
              {email}
            </a>

            <a
              href={`tel:${phone}`}
              className="flex items-center gap-3 text-sm transition-colors hover:text-lime"
            >
              <Phone size={18} className="text-lime" />
              {phone}
            </a>

          </div>

          <div className="mt-7 flex gap-3">

          </div>

        </div>
      </div>
    </section>
  )
};

export default ProfileCard