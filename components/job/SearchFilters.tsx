'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

const JOB_TYPES = ['Full-time', 'Part-time', 'Internship', 'Contract', 'Remote']
const EXPERIENCE = ['Entry-level', 'Mid-level', 'Senior', 'Executive']
const CITIES = [
  'Jakarta', 'Surabaya', 'Bandung', 'Yogyakarta', 'Semarang', 'Malang',
  'Tangerang', 'Bekasi', 'Depok', 'Cirebon', 'Surakarta', 'Purwokerto'
]

export function SearchFilters() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [city, setCity] = useState(searchParams.get('city') || '')
  const [jobType, setJobType] = useState(searchParams.get('job_type') || '')
  const [exp, setExp] = useState(searchParams.get('experience') || '')

  const apply = () => {
    const params = new URLSearchParams()
    if (city) params.set('city', city)
    if (jobType) params.set('job_type', jobType)
    if (exp) params.set('experience', exp)
    router.push(`/jobs?${params.toString()}`)
  }

  const clear = () => {
    setCity('')
    setJobType('')
    setExp('')
    router.push('/jobs')
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Kota</label>
        <select
          value={city}
          onChange={e => setCity(e.target.value)}
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-primary/50 outline-none"
        >
          <option value="">Semua</option>
          {CITIES.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Tipe Pekerjaan</label>
        <select
          value={jobType}
          onChange={e => setJobType(e.target.value)}
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-primary/50 outline-none"
        >
          <option value="">Semua</option>
          {JOB_TYPES.map(t => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Pengalaman</label>
        <select
          value={exp}
          onChange={e => setExp(e.target.value)}
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-primary/50 outline-none"
        >
          <option value="">Semua</option>
          {EXPERIENCE.map(e => (
            <option key={e} value={e}>{e}</option>
          ))}
        </select>
      </div>

      <button
        onClick={apply}
        className="w-full py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors"
      >
        Terapkan
      </button>
      <button
        onClick={clear}
        className="w-full py-2 border border-input rounded-md text-sm hover:bg-muted transition-colors"
      >
        Reset
      </button>
    </div>
  )
}
