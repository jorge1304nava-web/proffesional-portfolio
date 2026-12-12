import { useState } from "react";
import { Pencil, Trash2, Save, X } from "lucide-react";

export default function UpDelProjectCard({
  project,
  onProjectUpdated,
  onProjectDeleted
}) {

  const [editing, setEditing] = useState(false);

  const [title, setTitle] = useState(project.title);
  const [technology, setTechnology] = useState(
    project.technology
  );

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);


  // UPDATE PROJECT

  async function handleUpdate(event) {

    event.preventDefault();

    setLoading(true);
    setError(null);

    try {

      const response = await fetch(
        `http://localhost:3000/api/projects/${project.id}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            title,
            technology
          })
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update project");
      }

      const updatedProject = await response.json();

      onProjectUpdated(updatedProject);

      setEditing(false);

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);

    }
  }


  // DELETE PROJECT

  async function handleDelete() {

    const confirmed = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmed) return;

    setLoading(true);
    setError(null);

    try {

      const response = await fetch(
        `http://localhost:3000/api/projects/${project.id}`,
        {
          method: "DELETE"
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete project");
      }

      onProjectDeleted(project.id);

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);

    }
  }


  // GRAPHICAL INTERFACE

  return (

    <div className="bg-panel border border-white/10
                    rounded-2xl p-6 transition
                    hover:border-lime/40">

      {editing ? (

        <form
          onSubmit={handleUpdate}
          className="flex flex-col gap-3"
        >

          <input
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
            maxLength={100}
            className="bg-black/20 rounded-lg p-3
                       border border-white/10"
          />

          <input
            value={technology}
            onChange={e => setTechnology(e.target.value)}
            required
            maxLength={100}
            className="bg-black/20 rounded-lg p-3
                       border border-white/10"
          />

          <div className="flex gap-3">

            <button
              type="submit"
              disabled={loading}
              className="text-lime flex items-center gap-2"
            >
              <Save size={18} />
              Save
            </button>

            <button
              type="button"
              disabled={loading}
              onClick={() => setEditing(false)}
              className="flex items-center gap-2"
            >
              <X size={18} />
              Cancel
            </button>

          </div>

        </form>

      ) : (

        <div>

          <h3 className="text-xl font-bold text-lime">
            {project.title}
          </h3>

          <p className="text-white/60 mt-2">
            {project.technology}
          </p>

          <div className="flex gap-4 mt-6">

            <button
              disabled={loading}
              onClick={() => {
                setTitle(project.title);
                setTechnology(project.technology);
                setError(null);
                setEditing(true);
              }}
              className="text-lime hover:opacity-70"
              aria-label="Edit project"
            >
              <Pencil size={20} />
            </button>

            <button
              onClick={handleDelete}
              disabled={loading}
              className="text-red-400 hover:text-red-600"
              aria-label="Delete project"
            >
              <Trash2 size={20} />
            </button>

          </div>

        </div>

      )}

      {error && (
        <p className="text-red-400 mt-3">
          {error}
        </p>
      )}

    </div>

  );
}