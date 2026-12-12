import { useState } from "react"
import ProyectCard from '../components/ProyectCard'
import SectionCard from '../components/SectionCard'

function AreaCard({Area, Info = [] }) {

    //Initial display mode
    const [view, setView] = useState("collapsed");

    // Select the projects to display
    const visibleProjects =
    view === "expanded" ? Info : Info.slice(0, 2);

    // Change between display modes
    function changeView() {
    if (view === "collapsed") {
      setView("partial");
    } else if (view === "partial") {
      setView("expanded");
    } else {
      setView("collapsed");
    }
  }

    return(

<SectionCard
      title={Area.title}
      subtitle={Area.subtitle}
    >

      {/* Display projects */}
      {view !== "collapsed" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {visibleProjects.map((aux, index) => (
            <ProyectCard
              title={aux.title}
              description={aux.description}
              image={aux.image}
              technologies={aux.technologies}
              link={aux.link}
            />
          ))}

        </div>
      )}

      {/* Control button */}
      <button
        onClick={changeView}
        className="
          mt-6
          px-6 py-3
          bg-primary
          text-background
          rounded-lg
          font-bold
          hover:scale-105
          transition-all
          duration-300
        "
      >
        {view === "collapsed"
          ? "Show Projects ↓"
          : view === "partial"
          ? "Show All Projects ↓"
          : "Collapse Projects ↑"}
      </button>

    </SectionCard>  


    );
}


export default AreaCard