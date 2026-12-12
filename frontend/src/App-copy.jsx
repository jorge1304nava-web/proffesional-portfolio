import SkillDeveloped from './components/SkillDeveloped'
import Counter from './components/Counter'
import ProffesionalCard from './components/ProffesionalCard'
import Hero from './components/ux-card'
import {PresentationCard, PProfileCard} from './components/Presentation'
import SectionCard from './components/SectionCard'
import ProfileCard from './components/ProfileCard' 
import SkillsCard from './components/SkillCard'
import ProyectCard from './components/ProyectCard'
import ExperienceCard from './components/ExperienceCard'
import StrenghtsCards from './components/StrengthsCard'
import ContactCard from './components/ContactCard'
////////
import VideoShowcase from "./components/VideoShowcase.jsx"
import ProjectCard2 from './components/ProyectCard2.jsx'
import AnimatedCounter from "./components/AnimatedCounter.jsx";
import TiltCard from "./components/TiltCard";
import HeroSection from "./components/HeroSetion.jsx";
import './App.css'


const projects = [
  {
    title: "Industrial Robotics",
    description: "Automation and control of industrial robots.",
    image: "/public/icono-portfolio.png",
    technologies: ["KUKA", "ABB", "PLC"],
  },
  {
    title: "Industrial IoT",
    description: "Real-time monitoring and industrial communication.",
    image: "/public/icono-portfolio.png",
    technologies: ["MQTT", "Node.js", "SCADA"],
  },
  {
    title: "Web Development",
    description: "Modern applications using React and backend APIs.",
    image: "/public/icono-portfolio.png",
    technologies: ["React", "Tailwind", "Node.js"],
  },
  {
    title: "Web Development",
    description: "Modern applications using React and backend APIs.",
    image: "/public/icono-portfolio.png",
    technologies: ["React", "Tailwind", "Node.js"],
  },
];

function App() {

  return (

    <div>

      <PresentationCard></PresentationCard>
      <PProfileCard></PProfileCard>

      <div>
        <SectionCard 
          title="Automation and Robotics"
          subtitle="Automation and Robotics"
          >
          <p>Automation and Robotics</p>
          <p>SPAIN</p>
        </SectionCard>

        <SectionCard title="Electronic Systems" subtitle="Electronic SYsstems">
          <p>Electronic Systems</p>
          <p>SPAIN</p>
        </SectionCard>
      </div>
      
    <ProfileCard></ProfileCard>
    <SkillsCard></SkillsCard>

      <ProyectCard
        title="Ford Valencia"
        description="Industrial automation & monitiring system"
        image="/public/icono-portfolio.png"
        technologies={["Monitoring", "TCP" , "MQTT", "SCADA", "AWL/STL Siemens" , "Measurement", "Preventive Maintenance"]}
        link="https://example.com"

      />

      <ExperienceCard></ExperienceCard>

      <StrenghtsCards></StrenghtsCards>

      <ContactCard></ContactCard>  

      <VideoShowcase/>

      {/* ProjectsCard2 */}
      <main className="min-h-screen bg-zinc-950 p-10">

      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 lg:grid-cols-3">

        {projects.map((project) => (
          <ProjectCard2
            key={project.title}
            {...project}
          />
        ))}

      </div>

    </main>

    {/*AnimatedCounter */}

     <section className="bg-zinc-950 py-24">

      <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-3">

        <AnimatedCounter
          target={12}
          label="Completed Projects"
        />

        <AnimatedCounter
          target={20}
          label="Technologies"
        />

        <AnimatedCounter
          target={5}
          label="Years of Experience"
        />

      </div>

    </section>

    {/* TiltCard */}

    <section className="bg-zinc-950 px-6 py-24">

      <div className="mx-auto max-w-md">

        <TiltCard
          title="Industrial Robotics"
          description="Robot programming and industrial automation."
          image="/public/profile.png"
        />

      </div>

    </section>

    {/* HERO */}
    <HeroSection />

    </div>

  )
}


export default App
