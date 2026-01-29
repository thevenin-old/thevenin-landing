import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { getAllBlogPosts, getBlogPostBySlug, getTableOfContents } from '@/lib/blog-posts-new'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Calendar, Clock, ArrowLeft } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { MarkdownRenderer } from '@/components/markdown-renderer'
import { TableOfContentsSidebar } from '@/components/table-of-contents-sidebar'

interface BlogPostPageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateStaticParams() {
  const posts = getAllBlogPosts()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)
  
  if (!post) {
    return {
      title: 'Post Not Found | Thevenin',
    }
  }

  return {
    title: `${post.title} | Thevenin Blog`,
    description: post.excerpt,
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const toc = getTableOfContents(post.content)

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-16">
        {/* Back Button */}
        <div className="container mx-auto px-4 sm:px-6 pt-8 pb-4">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>
        </div>

        {/* Article Layout with Sidebar */}
        <article className="container mx-auto px-4 sm:px-6 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_250px] gap-12 max-w-7xl mx-auto">
            {/* Main Content */}
            <div className="min-w-0">
              {/* Title */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
                {post.title}
              </h1>

              {/* Meta Information */}
              <div className="flex flex-wrap items-center gap-4 mb-8 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{post.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{post.readTime}</span>
                </div>
              </div>

              {/* Authors */}
              <div className="flex flex-wrap gap-4 pb-8 mb-8 border-b border-border">
                {post.authorDetails.map((author) => (
                  <div key={author.id}>
                    <p className="text-base font-semibold">{author.name}</p>
                    <p className="text-sm text-muted-foreground">{author.title}</p>
                  </div>
                ))}
              </div>

              {/* Content */}
              <MarkdownRenderer content={post.content} />

              {/* Tags */}
              <div className="mt-12 pt-8 border-t border-border">
                <h3 className="text-sm font-semibold mb-4 text-muted-foreground uppercase tracking-wider">
                  Tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-sm px-3 py-1">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="mt-12 p-8 bg-linear-to-br from-primary/10 to-primary/5 rounded-2xl border border-primary/20">
                <h3 className="text-2xl font-bold mb-3">
                  Ready to build resilient infrastructure?
                </h3>
                <p className="text-muted-foreground mb-6">
                  Thevenin Platform is entirely built on Kubernetes Operators. Try it now!
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button asChild size="lg">
                    <Link href="/contact">Contact Sales</Link>
                  </Button>
                </div>
              </div>
            </div>

            {/* Table of Contents Sidebar */}
            <aside className="lg:block">
              <TableOfContentsSidebar items={toc} />
            </aside>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
