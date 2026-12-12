import Maintitle from '../components/page-title'
import AreaCard from '../components/project-areaCard'


const educationalProjects = [
  {
    title:"Plate Recognition",
    description:"Industrial automation & monitiring system over tool machine ",
    image:"/PlateRecognition.png",
    technologies:["Monitoring", "TCP" , "MQTT", "SCADA", "AWL/STL Siemens" , "Measurement", "Preventive Maintenance"],
    link:"https://example.com"
  },
  {
    title:"Industry Monitoring",
    description:"Industrial automation & monitiring system over tool machine ",
    image:"/IndustryMonitoring.png",
    technologies:["Monitoring", "TCP" , "MQTT", "SCADA", "AWL/STL Siemens" , "Measurement", "Preventive Maintenance"],
    link:"https://example.com"
  },
  {
    title:"Artificial Vision",
    description:"Industrial automation & monitiring system over tool machine ",
    image:"/ArtificialVision.png",
    technologies:["Monitoring", "TCP" , "MQTT", "SCADA", "AWL/STL Siemens" , "Measurement", "Preventive Maintenance"],
    link:"https://example.com"
  },
  {
    title:"Plate Recognition",
    description:"Industrial automation & monitiring system over tool machine ",
    image:"/PlateRecognition.png",
    technologies:["Monitoring", "TCP" , "MQTT", "SCADA", "AWL/STL Siemens" , "Measurement", "Preventive Maintenance"],
    link:"https://example.com"
  },
  {
    title:"Industry Monitoring",
    description:"Industrial automation & monitiring system over tool machine ",
    image:"/IndustryMonitoring.png",
    technologies:["Monitoring", "TCP" , "MQTT", "SCADA", "AWL/STL Siemens" , "Measurement", "Preventive Maintenance"],
    link:"https://example.com"
  },
  {
    title:"Artificial Vision",
    description:"Industrial automation & monitiring system over tool machine ",
    image:"/ArtificialVision.png",
    technologies:["Monitoring", "TCP" , "MQTT", "SCADA", "AWL/STL Siemens" , "Measurement", "Preventive Maintenance"],
    link:"https://example.com"
  }
]

const proffesionalProjects = [
  {
    title:"Car Industry",
    description:"Industrial automation & monitiring system over tool machine ",
    image:"/CarIndustry.png",
    technologies:["Monitoring", "TCP" , "MQTT", "SCADA", "AWL/STL Siemens" , "Measurement", "Preventive Maintenance"],
    link:"https://example.com"
  },
  {
    title:"Mining Industry",
    description:"Industrial automation & monitiring system over tool machine ",
    image:"/MiningIndustry.png",
    technologies:["Monitoring", "TCP" , "MQTT", "SCADA", "AWL/STL Siemens" , "Measurement", "Preventive Maintenance"],
    link:"https://example.com"
  },
  {
    title:"Railway Manufacturer",
    description:"Industrial automation & monitiring system over tool machine ",
    image:"/RailwayManufacturing.png",
    technologies:["Monitoring", "TCP" , "MQTT", "SCADA", "AWL/STL Siemens" , "Measurement", "Preventive Maintenance"],
    link:"https://example.com"
  }
]

const personalProjects = [
  {
    title:"Mathematic App",
    description:"Industrial automation & monitiring system over tool machine ",
    image:"/Mathematics.png",
    technologies:["Monitoring", "TCP" , "MQTT", "SCADA", "AWL/STL Siemens" , "Measurement", "Preventive Maintenance"],
    link:"https://example.com"
  },
  {
    title:"SCADA Monitoring Machine",
    description:"Industrial automation & monitiring system over tool machine ",
    image:"/SCADA.png",
    technologies:["Monitoring", "TCP" , "MQTT", "SCADA", "AWL/STL Siemens" , "Measurement", "Preventive Maintenance"],
    link:"https://example.com"
  },
  {
    title:"ROS2 - Robotic",
    description:"Industrial automation & monitiring system over tool machine ",
    image:"/ROS2.png",
    technologies:["Monitoring", "TCP" , "MQTT", "SCADA", "AWL/STL Siemens" , "Measurement", "Preventive Maintenance"],
    link:"https://example.com"
  }
]

function Projects() {
  return (
    <>
      <Maintitle
        titleone="My"
        titletwo="Projects"
        description="Showing differents projects to understand the power of my capacities. 
        Everything is simulated on a real server to view complex concepts on a visual way."
      />

      <AreaCard
        Area={{
          title:"Educational Projects",
          subtitle:"New technologies"
        }}
        Info={educationalProjects}

      />

      <AreaCard
        Area={{
          title:"Proffesional Projects",
          subtitle:"Industry and innovative solutions"
        }}
        Info={proffesionalProjects}

      />

      <AreaCard
        Area={{
          title:"Personal Projects",
          subtitle:"Expand and grow"
        }}
        Info={personalProjects}

      />

    </>
  );
}

export default Projects;