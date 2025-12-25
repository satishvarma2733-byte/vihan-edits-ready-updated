
import Reveal from "./Reveal"

export default function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-6 pt-32 pb-28">
      <Reveal>
        <h1 className="text-4xl md:text-6xl font-bold max-w-3xl">
          AI-powered video editor & designer crafting
          high-conversion visuals for modern brands.
        </h1>
      </Reveal>
      <Reveal>
        <div className="mt-8 flex gap-4">
          <a href="#work" className="px-6 py-3 bg-accent text-white rounded-lg">
            View Work →
          </a>
          <a href="#contact" className="px-6 py-3 border rounded-lg">
            Contact →
          </a>
        </div>
      </Reveal>
    </section>
  )
}
