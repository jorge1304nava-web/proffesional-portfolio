import {
  Lightbulb,
  Infinity,
  Users,
  Mountain
} from "lucide-react"

import SectionCard from "./SectionCard"

const strengths = [
  {
    title: "Problem Solving",
    description: "Turning complex challenges into practical solutions.",
    icon: Lightbulb
  },
  {
    title: "Adaptability",
    description: "Learning new technologies and adapting to changing environments.",
    icon: Infinity
  },
  {
    title: "Teamwork",
    description: "Collaborating across disciplines to achieve shared goals.",
    icon: Users
  },
  {
    title: "Curiosity",
    description: "Exploring new ideas through engineering and continuous learning.",
    icon: Mountain
  }
]

function StrengthsCard() {
  return (
    <SectionCard
      title="Key Strengths"
      subtitle="My Approach"
    >

      <div className="grid grid-cols-2 gap-6 md:grid-cols-4">

        {strengths.map((strength) => {

          const Icon = strength.icon

          return (
            <div
              key={strength.title}
              className="group text-center"
            >

              <Icon
                size={36}
                strokeWidth={1.5}
                className="mx-auto mb-4 text-lime transition-transform duration-300 group-hover:scale-110"
              />

              <h3 className="font-heading text-sm font-bold">
                {strength.title}
              </h3>

              <p className="mt-3 text-xs leading-5 text-muted">
                {strength.description}
              </p>

            </div>
          )
        })}

      </div>

    </SectionCard>
  )
}

export default StrengthsCard