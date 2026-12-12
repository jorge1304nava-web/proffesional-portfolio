import { useNavigate } from "react-router";
import ProjectCard from "../components/test2-ProjectCard";
import ProjectCard2 from "../components/test2-ProjectDetails2";

export default function Test2() {

  const project1 = {
    id: 29,
    title: "Automation",
    technology: "PLC"
  };

  const project2 = {
    id: 30,
    title: "Robotics",
    technology: "KUKA, ABB"
  };


  const navigate = useNavigate();

  function handleClick() {
    navigate("/projects/30");
  }

  return (
    <section className="max-w-5xl mx-auto p-10">

      <ProjectCard project={project1} />
      <ProjectCard project={project2} />


        <div className="bg-panel rounded-2xl p-6
                    border border-white/10
                    hover:border-lime/50
                    transition-all duration-300">
            <button onClick={handleClick}>
            Open project
            </button>
        </div>

       <ProjectCard2/>
    </section>
  );
}