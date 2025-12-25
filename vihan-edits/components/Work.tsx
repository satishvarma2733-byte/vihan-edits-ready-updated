
import Reveal from "./Reveal"

export default function Work() {
  return (
    <section id="work" className="max-w-6xl mx-auto px-6 py-24">
      <h2 className="text-3xl font-semibold mb-12">Selected Work</h2>
      <div className="grid md:grid-cols-2 gap-8">
        <Reveal><div className="aspect-video bg-slate-200 dark:bg-slate-800 rounded-xl" /></Reveal>
        <Reveal><div className="aspect-video bg-slate-200 dark:bg-slate-800 rounded-xl" /></Reveal>
      </div>
    </section>
  )
}
