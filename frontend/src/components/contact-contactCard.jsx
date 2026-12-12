import { Mail, ArrowUpRight } from "lucide-react"

import SectionCard from "./SectionCard"

function ContactCard() {
  return (
    <SectionCard
      title="Get in Touch"
      subtitle="Let's Build Something Together"
    >

      <div className="flex h-full flex-col justify-between">

        <p className="max-w-md text-sm leading-7 text-muted">
          Interested in collaborating, discussing an engineering
          challenge or exploring a professional opportunity?

          I'd be happy to hear from you.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">

          <a
            href="mailto:your-email@example.com"
            className="inline-flex items-center gap-3 rounded-xl bg-lime px-6 py-3 font-semibold text-ink transition-all hover:bg-white"
          >
            <Mail size={19} />
            Contact Me
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-xl border border-white/30 px-6 py-3 font-semibold transition-all hover:border-lime hover:text-lime"
          >
            LinkedIn
            <ArrowUpRight size={19} />
          </a>

        </div>

      </div>

    </SectionCard>
  )
}

export default ContactCard