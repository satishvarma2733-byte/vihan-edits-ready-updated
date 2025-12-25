
"use client"
import { useTheme } from "next-themes"

export default function Navbar() {
  const { theme, setTheme } = useTheme()
  return (
    <nav className="sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 h-16 flex justify-between items-center">
        <span className="font-medium">Vihan Edits</span>
        <div className="flex gap-6 items-center">
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="w-9 h-9 rounded-full border flex items-center justify-center"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
        </div>
      </div>
    </nav>
  )
}
