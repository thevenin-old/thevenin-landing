import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { getAuthor } from './authors'

export interface BlogPostFrontmatter {
  slug: string
  title: string
  date: string
  readTime: string
  authors: string[]
  tags: string[]
}

export interface BlogPost extends BlogPostFrontmatter {
  content: string
  excerpt: string
  authorDetails: Array<{
    id: string
    name: string
    title: string
    image?: string
  }>
}

export interface TableOfContentsItem {
  id: string
  text: string
  level: number
}

const postsDirectory = path.join(process.cwd(), 'content/blog')

export function getAllBlogPosts(): BlogPost[] {
  // Ensure directory exists
  if (!fs.existsSync(postsDirectory)) {
    return []
  }

  const fileNames = fs.readdirSync(postsDirectory)
  const allPostsData = fileNames
    .filter(fileName => fileName.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '')
      return getBlogPostBySlug(slug)
    })
    .filter((post): post is BlogPost => post !== null)

  // Sort posts by date
  return allPostsData.sort((a, b) => {
    const dateA = new Date(a.date).getTime()
    const dateB = new Date(b.date).getTime()
    return dateB - dateA
  })
}

export function getBlogPostBySlug(slug: string): BlogPost | null {
  try {
    const fullPath = path.join(postsDirectory, `${slug}.md`)
    
    if (!fs.existsSync(fullPath)) {
      return null
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)

    // Extract excerpt (first paragraph after truncate comment or first 200 chars)
    let excerpt = ''
    const truncateIndex = content.indexOf('<!-- truncate -->')
    if (truncateIndex !== -1) {
      const beforeTruncate = content.substring(0, truncateIndex).trim()
      const lines = beforeTruncate.split('\n').filter(line => line.trim() && !line.startsWith('#'))
      excerpt = lines.slice(0, 2).join(' ').substring(0, 200) + '...'
    } else {
      const plainText = content.replace(/[#*`\[\]()]/g, '').trim()
      excerpt = plainText.substring(0, 200) + '...'
    }

    // Get author details
    const authorDetails = (data.authors || []).map((authorId: string) => {
      const author = getAuthor(authorId)
      return author ? {
        id: author.id,
        name: author.name,
        title: author.title,
        image: author.image
      } : null
    }).filter(Boolean)

    return {
      slug: data.slug || slug,
      title: data.title,
      date: data.date,
      readTime: data.readTime,
      authors: data.authors || [],
      tags: data.tags || [],
      content,
      excerpt,
      authorDetails
    }
  } catch (error) {
    console.error(`Error reading blog post ${slug}:`, error)
    return null
  }
}

export function getTableOfContents(content: string): TableOfContentsItem[] {
  const headingRegex = /^(#{2,3})\s+(.+)$/gm
  const toc: TableOfContentsItem[] = []
  let match

  while ((match = headingRegex.exec(content)) !== null) {
    const level = match[1].length
    const text = match[2].trim()
    const id = text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')

    toc.push({ id, text, level })
  }

  return toc
}
