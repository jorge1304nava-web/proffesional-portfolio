import {
  Settings,
  Code2,
  Bot,
  Network
} from "lucide-react"

import SectionCard from "./SectionCard"

const skills = [
  {
    title: "Automation & Control",
    description: "PLC, Siemens S7, SCADA, WinCC, Modbus, Profinet",
    level: 95,
    icon: Settings
  },
  {
    title: "Software Development",
    description: "React, Node.js, Python, SQL, C++",
    level: 85,
    icon: Code2
  },
  {
    title: "Robotics & Mechatronics",
    description: "ABB, KUKA, motion control, system integration",
    level: 90,
    icon: Bot
  },
  {
    title: "IIoT & Data",
    description: "OPC UA, MQTT, industrial monitoring and analytics",
    level: 85,
    icon: Network
  }
]

function SkillsCard() {
  return (
    <SectionCard
      title="Core Skills"
      subtitle="Technical Expertise"
    >

      <div className="space-y-6">

        {skills.map((skill) => {

          const Icon = skill.icon

          return (
            <div
              key={skill.title}
              className="flex flex-col gap-4 border-b border-white/10 pb-5 last:border-none last:pb-0 sm:flex-row sm:items-center"
            >

              <div className="flex flex-1 items-center gap-4">

                <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-lime">
                  <Icon size={25} />
                </div>

                <div>
                  <h3 className="font-semibold">
                    {skill.title}
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-muted">
                    {skill.description}
                  </p>
                </div>

              </div>

              <div className="flex items-center gap-3 sm:w-36">

                <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-lime"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>

                <span className="w-9 text-right text-xs">
                  {skill.level}%
                </span>

              </div>

            </div>
          )
        })}

      </div>

    </SectionCard>
  )
}

export default SkillsCard