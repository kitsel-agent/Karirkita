import { NextResponse } from 'next/server'
import { queryOne } from '@/lib/db'

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const result = await queryOne<any>(
      `
      SELECT 
        j.id, j.title, j.company, j.description, j.requirements, j.benefits,
        j.salary_min, j.salary_max, j.salary_text, j.job_type, j.experience_level as experience,
        j.source_url, j.posted_at, j.created_at,
        ci.name as city, ci.province,
        CONCAT(ci.name, ', ', ci.province) AS location,
        s.name as source
      FROM jobs j
      LEFT JOIN cities ci ON j.city_id = ci.id
      LEFT JOIN sources s ON j.source_id = s.id
      WHERE j.id = $1 AND j.is_active = true
      `,
      [id]
    )

    if (!result) {
      return NextResponse.json({ error: 'Job not found' }, { status: 404 })
    }

    // JSONB arrays come as objects; ensure array
    const job = {
      ...result,
      requirements: Array.isArray(result.requirements) ? result.requirements : [],
      benefits: Array.isArray(result.benefits) ? result.benefits : [],
    }

    return NextResponse.json(job)

  } catch (error) {
    console.error(`GET /api/jobs/${id} error:`, error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
