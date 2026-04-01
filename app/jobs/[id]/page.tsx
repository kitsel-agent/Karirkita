import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, MapPin, Building2, Clock, DollarSign } from 'lucide-react'

interface JobDetailPageProps {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: JobDetailPageProps) {
  const { id } = await params
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/jobs/${id}`, { next: { revalidate: 300 } })
  if (!res.ok) return { title: 'Lowongan Tidak Ditemukan | KarirKita' }
  const job = await res.json()
  return {
    title: `${job.title} - ${job.company} | KarirKita`,
    description: job.description?.slice(0, 160) || 'Lowongan kerja di KarirKita',
  }
}

export default async function JobDetailPage({ params }: JobDetailPageProps) {
  const { id } = await params
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/jobs/${id}`, { next: { revalidate: 300 } })
  if (!res.ok) notFound()
  const job = await res.json()

  const formatSalary = (min?: number, max?: number) => {
    if (!min && !max) return 'Tidak jelas'
    if (min && max) return `Rp ${min.toLocaleString('id-ID')} - Rp ${max.toLocaleString('id-ID')}`
    if (min) return `Mulai Rp ${min.toLocaleString('id-ID')}`
    return `Hingga Rp ${max?.toLocaleString('id-ID')}`
  }

  const formatDate = (date: string) => new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-6">
        <Link href="/jobs" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Kembali ke Lowongan
        </Link>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="space-y-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">{job.title}</h1>
              <div className="flex items-center gap-2 text-lg text-muted-foreground">
                <Building2 className="w-5 h-5" />
                <span className="font-medium">{job.company}</span>
              </div>
              <div className="flex flex-wrap gap-3 mt-3">
                <span className="inline-flex items-center px-2 py-1 text-sm rounded-full bg-primary/10 text-primary font-medium">{job.job_type}</span>
                <span className="inline-flex items-center px-2 py-1 text-sm rounded-full bg-muted text-muted-foreground">{job.experience}</span>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 py-4 border-y">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="text-sm text-muted-foreground">Lokasi</div>
                  <div className="font-medium">{job.city}, {job.province}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <DollarSign className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="text-sm text-muted-foreground">Gaji</div>
                  <div className="font-medium">{formatSalary(job.salary_min, job.salary_max)}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="text-sm text-muted-foreground">Diposting</div>
                  <div className="font-medium">{formatDate(job.posted_at)}</div>
                </div>
              </div>
            </div>

            <div 
              className="prose prose-sm max-w-none"
              dangerouslySetInnerHTML={{ __html: job.description }}
            />

            {job.requirements && job.requirements.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold mb-3">Kualifikasi</h2>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  {job.requirements.map((req: string, idx: number) => (
                    <li key={idx}>{req}</li>
                  ))}
                </ul>
              </div>
            )}

            {job.benefits && job.benefits.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold mb-3">Manfaat</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {job.benefits.map((benefit: string, idx: number) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="text-green-600">✓</span>
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-4">
            <div className="p-6 rounded-xl border bg-card shadow-sm">
              <div className="text-2xl font-bold text-primary mb-2">
                {formatSalary(job.salary_min, job.salary_max)}
              </div>
              <a
                href={job.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full mb-3 px-4 py-2 bg-primary text-primary-foreground font-medium rounded-md hover:bg-primary/90 transition-colors h-10"
              >
                Lamar Sekarang
              </a>
              <p className="text-xs text-center text-muted-foreground">
                Anda akan diarahkan ke website {job.source}
              </p>
            </div>

            <div className="p-4 rounded-xl border bg-muted/30">
              <h3 className="font-semibold mb-2">Tips Lamar:</h3>
              <ul className="text-sm space-y-2 text-muted-foreground">
                <li>• Siapkan CV yang update</li>
                <li>• Baca deskripsi pekerjaan dengan seksama</li>
                <li>• Sertakan portofolio relevan</li>
                <li>• Persiapkan surat lamaran</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
