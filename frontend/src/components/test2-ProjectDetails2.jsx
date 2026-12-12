import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";

import { getProjectById } from "../services/projectService";

export default function ProjectDetails2() {

  const { id } = useParams();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {

    let active = true;

    async function loadProject() {

      try {

        setLoading(true);
        setError(null);

        const data = await getProjectById(id);

        if (active) setProject(data);

      } catch (err) {

        if (active) setError(err.message);

      } finally {

        if (active) setLoading(false);

      }
    }

    loadProject();

    return () => {
      active = false;
    };

  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!project) return <p>Project not found</p>;

  return (
    <section className="max-w-5xl mx-auto p-10">

      <Link to="/projects" className="text-lime">
        ← Back to projects
      </Link>

      <h1 className="text-4xl font-bold text-white mt-8">
        {project.title}
      </h1>

      <p className="text-white/60 mt-4">
        {project.technology}
      </p>

    </section>
  );
}