import { cn } from '@/lib/utils'

interface JobType {
  id: string
  title: string
  company: string
  location: string
  city: string
  province: string
  salary_min?: number
  salary_max?: number
  salary_text?: string
  job_type: string
  experience: string
  source: string
  source_url: string
  posted_at: Date
  created_at: Date
}

export function JobCard({ job }: { job: JobType }) {
  const formatSalary = (min?: number, max?: number) => {
    if (!min && !max) return 'Tidak disclose'
    if (min && max) return `Rp ${min.toLocaleString('id-ID')} - Rp ${max.toLocaleString('id-ID')}`
    if (min) return `Mulai Rp ${min.toLocaleString('id-ID')}`
    return `Hingga Rp ${max?.toLocaleString('id-ID')}`
  }

  const formatDate = (date: Date) => {
    const days = Math.floor((Date.now() - date.getTime()) / 86400000)
    if (days === 0) return 'Hari ini'
    if (days === 1) return '1 hari lalu'
    return `${days} hari lalu`
  }

  return (
    <a
      href={`/jobs/${job.id}`}
      className="block rounded-xl border bg-card p-6 hover:shadow-md transition-all hover:border-primary/50"
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold mb-1 line-clamp-2">{job.title}</h3>
          <p className="text-muted-foreground">{job.company}</p>
        </div>
        <span className="text-sm text-muted-foreground whitespace-nowrap">
          {formatDate(job.posted_at)}
        </span>
      </div>

      <div className="flex flex-wrap gap-3 mb-4">
        <span className="inline-flex items-center gap-1 text-sm">
          📍 {job.city}, {job.province}
        </span>
        {job.job_type && (
          <span className="inline-flex items-center px-2 py-1 text-xs rounded-full bg-primary/10 text-primary font-medium">
            {job.job_type}
          </span>
        )}
        {job.experience && (
          <span className="inline-flex items-center px-2 py-1 text-xs rounded-full bg-muted text-muted-foreground">
            {job.experience}
          </span>
        )}
      </div>

      {(job.salary_min || job.salary_max || job.salary_text) && (
        <p className="text-sm font-medium text-muted-foreground mb-4">
          💰 {formatSalary(job.salary_min, job.salary_max)}
        </p>
      )}

      <div className="flex items-center justify-between pt-3 border-t">
        <span className="text-xs text-muted-foreground">via {job.source}</span>
        <span className="text-sm font-medium text-primary hover:underline">
          Lihat detail →
        </span>
      </div>
    </a>
  )
}
