import Link from 'next/link'

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <h1 className="text-4xl font-bold mb-8">Tentang KarirKita</h1>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">Misi Kami</h2>
        <p className="text-muted-foreground leading-relaxed">
          KarirKita didirikan untuk membantu pekerja Indonesia, khususnya di Pulau Jawa, menemukan peluang karir yang 
          sesuai dengan keahlian dan aspirasi mereka. Kami mengumpulkan lowongan kerja dari berbagai sumber terpercaya 
          dan menyajikannya dalam satu platform yang mudah diakses. Selain itu, kami menyediakan materi edukasi seperti 
          panduan menulis CV, tips interview, dan cara membangun portofolio yang kuat.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">Cara Kerja</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Skriping otomatis dari LinkedIn, JobStreet, Kalibrr, Karir.com, dan sumber lain</li>
          <li>Normalisasi data dan deduplikasi untuk konsistensi</li>
          <li>Update berkala tiap 6 jam</li>
          <li>Fokus geografis: kota-kota di Pulau Jawa</li>
          <li>Konten edukasi dari sumber tepercaya (dengan atribusi)</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">Kontak</h2>
        <p className="text-muted-foreground leading-relaxed">
          Untuk pertanyaan, kolaborasi, atau request fitur, silakan hubungi kami melalui 
          <a href="mailto:hello@karirkita.id" className="text-primary hover:underline"> hello@karirkita.id</a>.
        </p>
      </section>

      <div className="pt-6 border-t">
        <Link href="/jobs" className="text-primary hover:underline">
          ← Kembali ke Lowongan
        </Link>
      </div>
    </div>
  )
}
