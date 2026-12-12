import SkillDeveloped from '../components/test/SkillDeveloped'
import Counter from '../components/test/Counter'
import ProffesionalCard from '../components/test/ProffesionalCard'
import PresentationCard from '../components/home-presentationCard.jsx'
import SectionCard from '../components/SectionCard'
import ProfileCard from '../components/about-profileCard.jsx' 
import SkillsCard from '../components/SkillCard'
import ProyectCard from '../components/ProyectCard'
import ExperienceCard from '../components/about-experienceCard.jsx'
import StrenghtsCards from '../components/StrengthsCard'
import ContactCard from '../components/contact-contactCard.jsx'
////////
import VideoShowcase from "../components/VideoShowcase.jsx"
import ProjectCard2 from '../components/ProyectCard2.jsx'
import AnimatedCounter from "../components/AnimatedCounter.jsx";
import TiltCard from "../components/TiltCard";
import HeroSection from "../components/HeroSetion.jsx";
import '../App.css'

////// Lesson 16 GET
import ProjectList from "../components/test/test-getProject.jsx"

////// Lesson 17 POST
import ProjectForm from "../components/test/test-postForm.jsx"

////// Lesson 18 UPDATE AND DELETE
import UpDelProjectCard from "../components/test/test-up-del-projectCard"

//Page Navigator
import PageNavigator from "../components/test-pageNavigator.jsx"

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

const sections = [
  { id: "industrial", title: "Industrial" },
  { id: "software", title: "Software" },
  { id: "academic", title: "Academic" },
  { id: "robotics", title: "Robotics" },
];


//Lesson 17 - Pasar el evento como argumento
//import { useState } from "react";
import { useState, useEffect } from "react";
/////////////////////////////////7


function Test() {

  //Lesson 17 - Pasar el evento
  // 1. Define the state
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /*const UpDelprojects = [
  { id: 1, title: "Robotics" , technology: "KUKA, ABB"},
  { id: 2, title: "SCADA" , technology: "Grafena, C#"},
  { id: 3, title: "Artificial Vision" , technology: "OpenCV"},  
  { id: 1, title: "Robotics" , technology: "KUKA, ABB"},
  { id: 2, title: "SCADA" , technology: "Grafena, C#"},
  { id: 3, title: "Artificial Vision" , technology: "OpenCV"}

];*/
  useEffect(() => {

    async function fetchProjects() {

      try {

        const response = await fetch(
          "http://localhost:3000/api/projects"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch projects");
        }

        const data = await response.json();

        setProjects(data);

      } catch (err) {

        setError(err.message);

      } finally {

        setLoading(false);

      }

    }

    fetchProjects();

  }, []);
  
  if (loading) {
    return <p>Loading projects...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  // 2. Define the ADD function
  function handleProjectCreated(newProject) {
    setProjects(previousProjects => [
      ...previousProjects,
      newProject
    ]);
  }

  // 3. Define the UPDATE function
  function handleProjectUpdated(updatedProject) {
  setProjects(previousProjects =>
    previousProjects.map(project =>
      project.id === updatedProject.id
        ? updatedProject
        : project
    )
  );
}

  // 4. Define the DELETE function
  function handleProjectDeleted(id) {
  setProjects(previousProjects =>
    previousProjects.filter(project =>
      project.id !== id
    )
  );
}

  return (
    <>

    <section className="max-w-7xl mx-auto px-8 py-0">

      <PageNavigator sections={sections}/>

      {/* UNO */}
      <section id="industrial" className="scroll-mt-40 py-20">
        <h2 className="font-heading text-6xl font-bold text-text-main">Industrial Projects</h2>

        <SkillDeveloped></SkillDeveloped>

        <Counter></Counter>

        <ProffesionalCard></ProffesionalCard>

      </section>

      {/* DOS */}
      <section id="software" className="scroll-mt-40 py-20">
        <h2 className="font-heading text-6xl font-bold text-text-main">Software Projects</h2>

        <PresentationCard></PresentationCard>
       
        <ProfileCard></ProfileCard>

        {/*SectionCard*/}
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

      </section>

      {/* TRES */}
      <section id="academic" className="scroll-mt-40 py-20">
        <h2 className="font-heading text-6xl font-bold text-text-main">Academic Projects</h2>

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

      </section>

      {/* CUATRO */}
      <section id="robotics" className="scroll-mt-40 py-20">
        <h2 className="font-heading text-6xl font-bold text-text-main">Robotics Projects</h2>

        {/* LESSON 16 - React - GET - SELECT */}
        <ProjectList></ProjectList>

        {/* LESSON 17 - React - POST - INSERT */}
        <ProjectForm onProjectCreated={handleProjectCreated}/>

        {/*{projects.map(project => (
          <p key={project.id}>{project.title} {project.technology}</p>
        ))}*/}

        {/* LESSON 18 - React - UPDATE/DELETE */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">

        {projects.map(project => (

        <UpDelProjectCard
          key={project.id}
          project={project}
          onProjectUpdated={handleProjectUpdated}
          onProjectDeleted={handleProjectDeleted}
        />
        ))}

        </div>

      </section>


    </section>

    </>
  );
}

export default Test;