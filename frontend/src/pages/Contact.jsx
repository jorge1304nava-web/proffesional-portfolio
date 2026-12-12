import Maintitle from '../components/page-title'
import ProfileCard from '../components/contact-profileCard' 
import ContactCard from '../components/contact-contactCard'

function Contact() {
  return (
    <>
    <section className='max-w-8xl mx-auto px-auto'>

      <Maintitle
      titleone="Get in"
      titletwo="Touch"
      description="Interested in collaborating on an engineering
        or software project? Feel free to get in touch!"
      />

    <ProfileCard></ProfileCard>

    <ContactCard></ContactCard>

    </section>

    </>
  );
}

export default Contact;