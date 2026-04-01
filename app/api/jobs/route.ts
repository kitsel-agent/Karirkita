import { NextRequest, NextResponse } from 'next/server'
import { query } from '@/lib/db'
import { PaginatedResponse } from '@/types/api'

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams
    const page = Math.max(1, parseInt(searchParams.get('page') || '1'))
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get('limit') || '20')))
    const offset = (page - 1) * limit

    const city = searchParams.get('city')
    const job_type = searchParams.get('job_type')
    const experience = searchParams.get('experience')
    const keyword = searchParams.get('keyword')

    const conditions: string[] = ['j.is_active = true']
    const params: any[] = []

    if (city) {
      params.push(city.toLowerCase())
      conditions.push(`LOWER(ci.name) = $${params.length}`)
    }
    if (job_type) {
      params.push(job_type)
      conditions.push(`j.job_type = $${params.length}`)
    }
    if (experience) {
      params.push(experience)
      conditions.push(`j.experience_level = $${params.length}`)
    }
    if (keyword) {
      params.push(`%${keyword.toLowerCase()}%`)
      conditions.push(`(LOWER(j.title) LIKE $${params.length} OR LOWER(j.company) LIKE $${params.length})`)
    }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : ''

    // Count total
    const countResult = await query<{ count: number }>(
      `SELECT COUNT(*) as count FROM jobs j LEFT JOIN cities ci ON j.city_id = ci.id ${where}`,
      params
    )
    const total = countResult[0]?.count || 0

    // Fetch jobs
    const jobsResult = await query<any>(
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
      ${where}
      ORDER BY j.posted_at DESC, j.created_at DESC
      LIMIT $${params.length + 1} OFFSET $${params.length + 2}
      `,
      [...params, limit, offset]
    )

    return NextResponse.json<PaginatedResponse<any>>({
      data: jobsResult,
      total,
      page,
      limit,
      hasMore: page * limit < total,
    })

  } catch (error) {
    console.error('GET /api/jobs error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
