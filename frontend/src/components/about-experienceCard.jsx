import SectionCard from '../components/SectionCard'

const experiences = [
  {
    company: "GEA",
    role: "Software Developer",
    period: "2017-2018",
    description:
      "Development of software solutions using Electron, Node.js and SQL."
  },
  {
    company: "Etxe-Tar",
    role: "SCADA Engineer",
    period: "2019-2020",
    description:
      "Development of real-time industrial monitoring and SCADA systems."
  },
  {
    company: "Aingura IIoT",
    role: "Automation & Mechatronics Engineer",
    period: "2020-2026",
    description:
      "PLC programming, industrial communications, robotics and IIoT integration."
  }
]

function ExperienceCard() {
  return (
    <SectionCard
      title="Professional Experience"
      subtitle="Career Timeline"
    >

      <div className="relative ml-2 border-l border-lime/50">

        {experiences.map((experience) => (
          <div
            key={experience.company}
            className="relative pb-8 pl-8 last:pb-0"
          >

            <span className="absolute -left-[7px] top-1 h-3.5 w-3.5 rounded-full bg-lime" />

            <div className="flex flex-wrap items-start justify-between gap-2">

              <div>
                <h3 className="font-semibold text-left">
                  {experience.company}
                </h3>

                <p className="mt-1 text-sm text-lime">
                  {experience.role}
                </p>
              </div>

              <span className="text-xs text-muted">
                {experience.period}
              </span>

            </div>

            <p className="mt-3 text-sm leading-6 text-muted">
              {experience.description}
            </p>

          </div>
        ))}

      </div>

    </SectionCard>
  )
}

export default ExperienceCard