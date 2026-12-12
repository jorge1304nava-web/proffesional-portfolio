import { Link } from "react-router";
import { ArrowRight, Cpu } from "lucide-react";

export default function ProjectCard({ project }) {

  return (

    <div className="bg-panel rounded-2xl p-6
                    border border-white/10
                    hover:border-lime/50
                    transition-all duration-300">

      <Cpu size={35} className="text-lime mb-4" />

      <h2 className="text-2xl font-bold text-white">
        {project.title}
      </h2>

      <p className="text-white/60 mt-2">
        {project.technology}
      </p>

      <Link
        to={`/projects/${project.id}`}
        className="flex items-center gap-3 mt-6
                   text-lime hover:gap-5
                   transition-all duration-300"
      >
        Explore project
        <ArrowRight size={20} />
      </Link>

    </div>
  );
}