import { JobCard } from '@/components/job/JobCard'
import { SearchFilters } from '@/components/job/SearchFilters'
import { PaginatedResponse } from '@/types/api'

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const params = await searchParams
  const cityFilter = params.city as string | undefined

  const paramsList = new URLSearchParams()
  if (cityFilter) paramsList.set('city', cityFilter)
  if (params.job_type) paramsList.set('job_type', params.job_type as string)
  if (params.experience) paramsList.set('experience', params.experience as string)
  paramsList.set('limit', '50')
  
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/jobs?${paramsList.toString()}`, {
    next: { revalidate: 300 },
  })

  const { data: jobs, total }: PaginatedResponse<any> = res.ok ? await res.json() : { data: [], total: 0 }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-64 shrink-0">
          <div className="sticky top-24 space-y-6">
            <div className="p-4 rounded-xl border bg-card">
              <h2 className="font-semibold mb-4">Filter</h2>
              <SearchFilters />
            </div>
          </div>
        </aside>

        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold">Lowongan Kerja</h1>
              <p className="text-muted-foreground">{total} lowongan ditemukan</p>
            </div>
            <select className="rounded-md border border-input bg-background px-3 py-2 text-sm">
              <option value="newest">Terbaru</option>
              <option value="salary_high">Gaji Tertinggi</option>
              <option value="salary_low">Gaji Terendah</option>
            </select>
          </div>

          {jobs.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Tidak ada lowongan yang sesuai.</p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {jobs.map((job: any) => (
                <JobCard 
                  key={job.id} 
                  job={{
                    ...job,
                    posted_at: new Date(job.posted_at),
                    created_at: new Date(job.created_at),
                  }} 
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
