
"use client"
import { useState } from "react"
import { sendMessage } from "@/lib/actions"

export default function Contact() {
  const [done, setDone] = useState(false)
  async function action(formData: FormData) {
    await sendMessage(formData)
    setDone(true)
  }
  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 py-32">
      <h2 className="text-3xl font-semibold mb-4">Let’s work together</h2>
      {done ? (
        <p className="text-green-600">Thanks! I’ll contact you shortly.</p>
      ) : (
        <form action={action} className="grid md:grid-cols-2 gap-6 mt-8">
          <input name="name" required placeholder="Name" className="p-3 border rounded-lg bg-transparent" />
          <input name="email" required type="email" placeholder="Email" className="p-3 border rounded-lg bg-transparent" />
          <textarea name="message" required placeholder="Project details" rows={4} className="p-3 border rounded-lg bg-transparent md:col-span-2" />
          <button className="px-6 py-3 bg-accent text-white rounded-lg">Send Message →</button>
          <a href="https://wa.me/918886855646" className="px-6 py-3 border rounded-lg text-center">WhatsApp</a>
        </form>
      )}
    </section>
  )
}
