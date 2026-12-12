import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";

export default function ProjectDetails() {

  const { id } = useParams();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {

    const controller = new AbortController();

    async function fetchProject() {

      try {

        setLoading(true);
        setError(null);

        const response = await fetch(
          `http://localhost:3000/api/projects/${id}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Project not found");
        }

        const data = await response.json();

        setProject(data[0] ?? null);

      } catch (err) {

        if (err.name !== "AbortError") {
          setError(err.message);
        }

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }

      }

    }

    fetchProject();

    return () => controller.abort();

  }, [id]);


  if (loading) return <p>Loading project...</p>;

  if (error) return <p>{error}</p>;

  if (!project) return <p>Project not found</p>;


  return (

    <section className="max-w-5xl mx-auto p-10">

      <Link to="/test2" className="text-lime">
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