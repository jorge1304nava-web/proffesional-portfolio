import PresentationCard from '../components/home-presentationCard'
import InfiniteCarousel from '../components/home-infiniteCarousel'

import { projects } from "../data/projects";

function Home() {
  return (
    <>

      <section className="max-w-8xl mx-auto px-auto">

        <PresentationCard></PresentationCard>

        <InfiniteCarousel projects={projects} />

      </section>
      
    </>
  );
}

export default Home;