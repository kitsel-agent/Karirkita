import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Clock, Calendar } from 'lucide-react'

interface LearnDetailPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: LearnDetailPageProps) {
  const { slug } = await params
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/articles/${slug}`, { next: { revalidate: 300 } })
  if (!res.ok) return { title: 'Artikel Tidak Ditemukan | KarirKita' }
  const article = await res.json()
  return {
    title: `${article.title} | KarirKita`,
    description: article.meta_description || article.excerpt || article.content.slice(0, 160),
  }
}

export default async function LearnDetailPage({ params }: LearnDetailPageProps) {
  const { slug } = await params
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/articles/${slug}`, { next: { revalidate: 300 } })
  if (!res.ok) notFound()
  const article = await res.json()

  const formatDate = (date: string) => new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-6">
        <Link href="/learn" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Kembali ke Panduan
        </Link>
      </div>

      <article>
        <header className="mb-8">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
              {article.category}
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{article.title}</h1>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              Dipublikasikan {formatDate(article.published_at)}
            </span>
            {article.read_time && (
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {article.read_time} menit baca
              </span>
            )}
          </div>
        </header>

        {article.featured_image && (
          <img
            src={article.featured_image}
            alt={article.title}
            className="w-full rounded-xl mb-8"
          />
        )}

        {(article.excerpt) && (
          <p className="text-xl text-muted-foreground mb-8 border-l-4 border-primary pl-4 italic">
            {article.excerpt}
          </p>
        )}

        <div 
          className="prose prose-sm max-w-none"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        {article.tags && article.tags.length > 0 && (
          <footer className="mt-12 pt-6 border-t">
            <h4 className="font-semibold mb-3">Tag:</h4>
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag: string) => (
                <span key={tag} className="px-3 py-1 rounded-full bg-muted text-sm text-muted-foreground">
                  #{tag}
                </span>
              ))}
            </div>
          </footer>
        )}
      </article>
    </div>
  )
}
