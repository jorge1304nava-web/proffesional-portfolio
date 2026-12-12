function ProffesionalCard() {
  return (
    <div
      className="
        bg-gray-900
        text-white
        p-8
        rounded-2xl
        shadow-lg
        border border-gray-700
        hover:border-blue-500
        hover:shadow-2xl
        hover:-translate-y-2
        hover:scale-105
        transition-all
        duration-300
        cursor-pointer
      "
    >
      <h2 className="text-2xl font-bold mb-4">
        Robotics Project
      </h2>

      <p className="text-gray-400 mb-6">
        Industrial automation using React and Python.
      </p>

      <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg transition-colors">
        Learn More
      </button>
    </div>
  );
}

export default ProffesionalCard;