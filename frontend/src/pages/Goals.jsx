import SkillsCard from '../components/SkillCard'
import StrenghtsCards from '../components/StrengthsCard'

function Goals() {
  return (
    <>
    <section className="max-w-5xl mx-auto px-8 py-20">

      <h1 className="text-5xl font-heading font-bold mb-8">
        Personal <span className="text-primary">Goals.</span>
      </h1>

      <p className="text-text-muted text-lg mb-10">
        Continuous learning, innovation, and personal development.
      </p>

      <div className="grid md:grid-cols-2 gap-6">

        <div className="bg-surface p-8 rounded-xl">
          <h2 className="text-primary text-xl font-bold">
            Engineering
          </h2>
          <p className="text-text-muted mt-4">
            Develop innovative automation and robotics solutions.
          </p>
        </div>

        <div className="bg-surface p-8 rounded-xl">
          <h2 className="text-primary text-xl font-bold">
            Personal Growth
          </h2>
          <p className="text-text-muted mt-4">
            Explore new technologies, languages, and challenges.
          </p>
        </div>

      </div>

    </section>

    <SkillsCard></SkillsCard>

    <StrenghtsCards></StrenghtsCards>

    </>

  );
}

export default Goals;