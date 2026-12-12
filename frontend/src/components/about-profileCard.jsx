export default function ProfileCard() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-panel mb-10 p-8 text-main shadow-2xl md:p-12">
    
      <div className="grid items-center gap-10 md:grid-cols-2">

        {/* Personal information */}
        <div className="space-y-6">

          <span className="inline-block rounded-full border border-[#B9FF66]/40 px-4 py-2 text-sm text-[#B9FF66]">
            ENGINEERING PORTFOLIO
          </span>

          <div>
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
              Jorge Navacerrada
            </h1>

            <h2 className="mt-4 text-xl font-medium text-[#B9FF66]">
              Automation & Engineered Solutions
            </h2>
          </div>

            <p className="max-w-d leading-relaxed text-color-text-main text-justify">Let me briefly introduce myself.</p>
            
            <p className="max-w-d leading-relaxed text-color-text-main text-justify"> My name is Jorge Navacerrada, and I began my studies in
            Madrid, choosing a career in hardware and computer systems, driven by my passion for
            technology and natural curiosity.</p>

            <p className="max-w-d leading-relaxed text-color-text-main text-justify"> After completing my degree, I worked as a software
            developer, gaining experience in programming and system maintenance. During that time,
            I decided to deepen my knowledge of automation and robotics. This motivated me to
            move to Bilbao, take on new challenges, and continue growing professionally.</p>

            <p className="max-w-d leading-relaxed text-color-text-main text-justify">
            Over the years, I have contributed to projects across various industries, including mining,
            automotive, airports, solar energy, railways, and machine tool manufacturing. My
            background includes extensive experience with PLC and SCADA systems, sensor
            integration, data acquisition, industrial networks, and communication protocols. These skills
            allow me to develop reliable and scalable automation solutions.</p>
            
            <p className="max-w-d leading-relaxed text-color-text-main text-justify">Outside of work, I am
            passionate about nature and outdoor activities. I enjoy sports such as cycling, artistic
            gymnastics, and skiing. I also like to train after work to maintain a healthy and balanced
            lifestyle. Thanks to reach to here.</p>


          {/* Contact information */}
          <div className="space-y-3 border-t border-white/10 pt-6">

            <p className="text-sm text-[#9CAFA5]">
              EMAIL
            </p>
            <a
              href="mailto:your-email@example.com"
              className="block transition-colors hover:text-[#B9FF66]"
            >
              jorge1304nava@gmail.com
            </a>

            <p className="pt-3 text-sm text-[#9CAFA5]">
              PHONE
            </p>
            <a
              href="tel:+34000000000"
              className="block transition-colors hover:text-[#B9FF66]"
            >
              +34 630 394 127
            </a>

          </div>
        </div>

        {/* Profile photograph */}
        <div className="relative mx-auto w-full max-w-sm">

          <div className="absolute -inset-3 rounded-3xl bg-[#B9FF66]/15 blur-2xl" />

          <img
            src="/public/profile.png"
            alt="Portrait of Jorge Navacerrada"
            className="relative aspect-[4/5] w-full rounded-2xl border border-[#B9FF66]/30 object-cover grayscale transition-all duration-500 hover:grayscale-0"
          />

          <div className="absolute -bottom-4 -left-4 rounded-xl bg-[#B9FF66] px-5 py-3 font-semibold text-[#101816] shadow-xl">
            ENGINEER / DEVELOPER
          </div>

        </div>

      </div>
    </section>
  );
}

