import { useState } from "react";

export default function ProjectForm({ onProjectCreated }) {

  const [title, setTitle] = useState("");
  const [technology, setTechnology] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(event) {

    event.preventDefault();

    setLoading(true);
    setError(null);

    try {

      const response = await fetch(
        'http://localhost:3000/api/projects',
        {
          method: "POST",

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
        throw new Error("Failed to create project");
      }

      const newProject = await response.json();

      onProjectCreated(newProject);

      setTitle("");
      setTechnology("");

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);

    }
  }

  return (

    <form
      onSubmit={handleSubmit}
      className="bg-panel border border-white/10
                 rounded-2xl p-6 flex flex-col gap-4"
    >

      <h2 className="text-xl font-bold text-lime">
        Create Project
      </h2>

      <input
        type="text"
        placeholder="Project title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        maxLength={100}
        className="bg-black/20 rounded-lg p-3
                   border border-white/10 text-white"
      />

      <input
        type="text"
        placeholder="Technology"
        value={technology}
        onChange={(e) => setTechnology(e.target.value)}
        required
        maxLength={100}
        className="bg-black/20 rounded-lg p-3
                   border border-white/10 text-white"
      />

      <button
        type="submit"
        disabled={loading}
        className="bg-lime text-black font-bold
                   rounded-lg p-3 transition
                   hover:opacity-80 disabled:opacity-50"
      >
        {loading ? "Creating..." : "Add project"}
      </button>

      {error && (
        <p className="text-red-400">{error}</p>
      )}

    </form>
  );
}