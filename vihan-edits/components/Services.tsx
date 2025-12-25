
import Reveal from "./Reveal"
const services = ["Video Editing", "AI Visuals", "Brand Design", "Web Design"]

export default function Services() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24">
      <h2 className="text-3xl font-semibold mb-12">Services</h2>
      <div className="grid md:grid-cols-4 gap-6">
        {services.map(s => (
          <Reveal key={s}>
            <div className="p-6 border rounded-xl">{s}</div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
