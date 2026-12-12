import Maintitle from '../components/page-title'
import ProfileCard from '../components/about-profileCard'
import ExperienceCard from '../components/about-experienceCard'


function About() {
  return (
  <>

  <section className='max-w-8xl mx-auto px-auto'>

    <Maintitle
      titleone="About"
      titletwo="Me"
      description="I'm an engineer passionate about automation,
        robotics, and software development.

        I enjoy creating innovative solutions that
        combine engineering principles with modern technology."
    />
  
    <ProfileCard></ProfileCard>

    <ExperienceCard></ExperienceCard>

  </section>
    </>

    
  );
}

export default About;