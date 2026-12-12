export default function PresentationCard() {
  return (
    <section className="min-h-screen bg-background flex flex-col justify-center px-8">
      <p className="font-code text-primary mb-4">
        ENGINEERING / AUTOMATION / INNOVATIVE / SOFTWARE 
      </p>

      <h1 className="font-heading text-6xl font-bold text-text-main">
        Engineering
        <span className="text-primary"> Beyond Limits.</span>
      </h1>

      <p className="font-body text-text-muted text-xl mt-6">
        Building intelligent systems and digital experiences.
      </p>

    <div>
      <button className="bg-primary text-background mx-4 px-8 py-4 rounded-lg mt-8 w-fit font-bold hover:scale-105 transition-transform">
        Explore Projects →
      </button>

      <button className="bg-primary text-background mx-4 px-8 py-4 rounded-lg mt-8 w-fit font-bold hover:scale-105 transition-transform">
        Contact me →
      </button>
    </div>


    </section>
  );
}