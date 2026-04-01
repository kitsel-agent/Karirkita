import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })

export const metadata: Metadata = {
  title: 'KarirKita - Lowongan Kerja Jawa & Karir Tips',
  description: 'Informasi lowongan kerja di Pulau Jawa dan panduan karir untuk meningkatkan kemungkinan diterima kerja.',
  keywords: ['lowongan kerja', 'kerja Jawa', 'karir tips', 'CV', 'portofolio', 'Indonesia'],
  openGraph: {
    title: 'KarirKita - Lowongan Kerja & Tips Karir',
    description: 'Temukan lowongan kerja di Jawa dan belajar cara membangun karir yang solid.',
    type: 'website',
    locale: 'id_ID',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className={inter.variable}>
      <body className="antialiased min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}

function Header() {
  return (
    <header className="border-b border-border/40 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <a href="/" className="text-2xl font-bold text-primary">
          KarirKita
        </a>
        <nav className="hidden md:flex items-center gap-6">
          <a href="/jobs" className="text-sm font-medium hover:text-primary transition-colors">
            Lowongan
          </a>
          <a href="/learn" className="text-sm font-medium hover:text-primary transition-colors">
            Edukasi
          </a>
          <a href="/about" className="text-sm font-medium hover:text-primary transition-colors">
            Tentang
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 text-sm font-medium rounded-md border border-input bg-background hover:bg-accent transition-colors">
            Masuk
          </button>
          <button className="px-4 py-2 text-sm font-medium rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
            Daftar
          </button>
        </div>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="border-t border-border/40 py-8 bg-muted/30">
      <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} KarirKita. Akses lowongan kerja & tips karir di Pulau Jawa.</p>
        <p className="mt-2">Dibuat dengan ❤️ untuk pekerja Indonesia.</p>
      </div>
    </footer>
  )
}
