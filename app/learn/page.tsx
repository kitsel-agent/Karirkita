import Link from 'next/link'
import { BookOpen, Clock, Tag, ArrowRight } from 'lucide-react'

export default async function LearnPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const params = await searchParams
  const category = params.category as string | undefined

  const paramsList = new URLSearchParams()
  if (category) paramsList.set('category', category)
  paramsList.set('limit', '12')

  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/articles?${paramsList.toString()}`, {
    next: { revalidate: 300 },
  })
  const { data: articles, total } = res.ok ? await res.json() : { data: [], total: 0 }

  const categories = ['CV & Resume', 'Interview', 'Portofolio', 'Soft Skills', 'Karir Tips']

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Panduan Karir</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Belajar cara menulis CV, menjawab interview, membangun portofolio, dan mengembangkan skill untuk karir di dunia kerja.
        </p>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1">
          <div className="sticky top-24 space-y-4">
            <div className="p-4 rounded-xl border bg-card">
              <h2 className="font-semibold mb-3">Kategori</h2>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/learn"
                    className={`block py-1 px-2 rounded ${!category ? 'bg-primary/10 text-primary font-medium' : 'hover:text-primary'}`}
                  >
                    Semua Artikel
                  </Link>
                </li>
                {categories.map(cat => (
                  <li key={cat}>
                    <Link
                      href={`/learn?category=${encodeURIComponent(cat)}`}
                      className={`block py-1 px-2 rounded ${category === cat ? 'bg-primary/10 text-primary font-medium' : 'hover:text-primary'}`}
                    >
                      {cat}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>

        <div className="lg:col-span-3">
          <p className="text-muted-foreground mb-6">{total} artikel ditemukan</p>

          {articles.length === 0 ? (
            <div className="text-center py-12 border rounded-xl bg-muted/30">
              <p className="text-muted-foreground">Belum ada artikel di kategori ini.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {articles.map((article: any) => (
                <Link
                  key={article.id}
                  href={`/learn/${article.slug}`}
                  className="group block rounded-xl border bg-card p-5 hover:shadow-md transition-all hover:border-primary/50"
                >
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {article.excerpt || article.content.slice(0, 120) + '...'}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {article.read_time || 5} menit baca
                    </span>
                    <span className="flex items-center gap-1">
                      <Tag className="w-4 h-4" />
                      {article.category}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
