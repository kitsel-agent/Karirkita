import Link from 'next/link'
import { Search, MapPin, ArrowRight } from 'lucide-react'

export default function HomePage() {
  const featuredCities = ['Jakarta', 'Surabaya', 'Bandung', 'Yogyakarta', 'Semarang', 'Malang']

  return (
    <div className="flex-1">
      {/* Hero */}
      <section className="relative overflow-hidden py-20 md:py-28 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-balance">
              Temukan <span className="text-primary">Lowongan Kerja</span> di Pulau Jawa
            </h1>
            <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
              KarirKita mengumpulkan lowongan dari berbagai sumber terpercaya plus tips CV, interview, dan pengembangan karir untuk kamu.
            </p>

            {/* Search */}
            <div className="max-w-2xl mx-auto">
              <div className="flex flex-col sm:flex-row gap-3 p-2 bg-card rounded-xl border shadow-sm">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Posisi, perusahaan, atau kata kunci..."
                    className="w-full pl-10 pr-4 py-3 rounded-lg bg-transparent border-0 focus:ring-2 focus:ring-primary/50 outline-none text-base"
                  />
                </div>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <select className="appearance-none pl-10 pr-8 py-3 rounded-lg bg-transparent border-0 focus:ring-2 focus:ring-primary/50 outline-none text-base min-w-[160px] cursor-pointer">
                    <option value="">Semua Kota</option>
                    {featuredCities.map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>
                <button className="px-8 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
                  Cari
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {[
                { value: '10,000+', label: 'Lowongan Aktif' },
                { value: '500+', label: 'Perusahaan' },
                { value: '8', label: 'Kota di Jawa' },
                { value: '50K+', label: 'Pengunjung/Bulan' },
              ].map((stat, idx) => (
                <div key={idx} className="p-4 rounded-lg border bg-card">
                  <div className="text-2xl md:text-3xl font-bold text-primary">{stat.value}</div>
                  <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-3">Jelajahi Berdasarkan Kategori</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Temukan lowongan sesuai bidang keahlianmu
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-5xl mx-auto">
            {[
              { name: 'Teknologi', icon: '💻', count: '1,234', slug: 'teknologi' },
              { name: 'Bisnis', icon: '📊', count: '856', slug: 'bisnis' },
              { name: 'Desain', icon: '🎨', count: '432', slug: 'desain' },
              { name: 'Pemasaran', icon: '📢', count: '567', slug: 'pemasaran' },
              { name: 'Keuangan', icon: '💰', count: '321', slug: 'keuangan' },
            ].map(cat => (
              <Link
                key={cat.name}
                href={`/jobs?category=${encodeURIComponent(cat.slug)}`}
                className="group p-6 rounded-xl border bg-card hover:shadow-md transition-all hover:border-primary/50 text-center"
              >
                <div className="text-3xl mb-3">{cat.icon}</div>
                <h3 className="font-semibold mb-1">{cat.name}</h3>
                <p className="text-sm text-muted-foreground">{cat.count} lowongan</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Cities */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-3">Lowongan di Kota Jawa</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Jelajahi kesempatan kerja di berbagai kota besar di Pulau Jawa
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {featuredCities.map(city => (
              <Link
                key={city}
                href={`/jobs?city=${encodeURIComponent(city)}`}
                className="group p-5 rounded-xl border bg-card hover:shadow-md transition-all hover:border-primary/50 text-center"
              >
                <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">{city}</h3>
                <p className="text-sm text-muted-foreground">Lihat lowongan →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary/5">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Siap Menemukan Karir Impianmu?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Daftar sekarang untuk mendapatkan notifikasi lowongan terbaru sesuai preferensimu.
          </p>
          <Link
            href="/jobs"
            className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors"
          >
            Cari Lowongan Sekarang
            <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: '🎯',
                title: 'Lowongan Terupdate',
                desc: 'Dikumpulkan otomatis dari LinkedIn, JobStreet, Kalibrr, dan sumber terpercaya lainnya.'
              },
              {
                icon: '📍',
                title: 'Fokus Pulau Jawa',
                desc: 'Coverage lengkap kota-kota besar di Jawa: Jakarta, Surabaya, Bandung, Yogyakarta, dan lainnya.'
              },
              {
                icon: '📚',
                title: 'Tips & Edukasi Karir',
                desc: 'Panduan CV, interview, pengembangan skill, dan strategi meningkatkan peluang diterima kerja.'
              },
            ].map(feature => (
              <div key={feature.title} className="p-6 rounded-xl border bg-card">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
