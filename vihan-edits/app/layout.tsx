
import "./globals.css"
import { Providers } from "./providers"

export const metadata = {
  title: "Vihan Edits – AI Video Editor & Designer",
  description: "AI-powered video editing, design & websites for modern brands."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#F7F8FA] text-slate-900 dark:bg-[#020617] dark:text-slate-200">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
