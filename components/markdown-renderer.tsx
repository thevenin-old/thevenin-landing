'use client'

import React, { JSX } from 'react'
import Image from 'next/image'

interface MarkdownRendererProps {
  content: string
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const renderContent = () => {
    const lines = content.split('\n')
    const elements: JSX.Element[] = []
    let key = 0
    let inList = false
    let listItems: string[] = []

    const flushList = () => {
      if (listItems.length > 0) {
        elements.push(
          <ul key={key++} className="list-disc list-inside space-y-2 my-6 text-lg">
            {listItems.map((item, idx) => (
              <li key={idx} className="leading-relaxed">{item}</li>
            ))}
          </ul>
        )
        listItems = []
      }
      inList = false
    }

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i]
      
      // Skip truncate comments
      if (line.includes('<!-- truncate -->')) {
        continue
      }

      // Handle images
      if (line.trim().startsWith('![')) {
        flushList()
        const match = line.match(/!\[([^\]]*)\]\(([^)]+)\)/)
        if (match) {
          const alt = match[1]
          const src = match[2]
          elements.push(
            <div key={key++} className="my-8">
              <Image
                src={src}
                alt={alt}
                width={800}
                height={400}
                className="rounded-lg w-full h-auto"
                unoptimized
              />
            </div>
          )
        }
        continue
      }

      // Handle small text (image credits)
      if (line.trim().startsWith('<small>')) {
        flushList()
        const content = line.replace(/<\/?small>/g, '')
        // Parse ins tags for links
        const parsed = parseInlineElements(content)
        elements.push(
          <p key={key++} className="text-sm text-muted-foreground italic -mt-6 mb-8">
            {parsed}
          </p>
        )
        continue
      }

      // Handle headings
      if (line.startsWith('## ')) {
        flushList()
        const text = line.slice(3)
        const id = text
          .toLowerCase()
          .replace(/[^a-z0-9\s-]/g, '')
          .replace(/\s+/g, '-')
        elements.push(
          <h2 key={key++} id={id} className="text-3xl font-bold mt-12 mb-6 scroll-mt-24">
            {text}
          </h2>
        )
        continue
      }

      if (line.startsWith('### ')) {
        flushList()
        const text = line.slice(4)
        const id = text
          .toLowerCase()
          .replace(/[^a-z0-9\s-]/g, '')
          .replace(/\s+/g, '-')
        elements.push(
          <h3 key={key++} id={id} className="text-2xl font-semibold mt-10 mb-4 scroll-mt-24">
            {text}
          </h3>
        )
        continue
      }

      if (line.startsWith('# ')) {
        flushList()
        continue // Skip h1 as it's in the header
      }

      // Handle empty lines
      if (line.trim() === '') {
        flushList()
        elements.push(<div key={key++} className="h-4" />)
        continue
      }

      // Handle blockquotes
      if (line.trim().startsWith('"') && line.trim().endsWith('"')) {
        flushList()
        const quoteContent = line.trim()
        const parsed = parseInlineElements(quoteContent)
        elements.push(
          <blockquote key={key++} className="border-l-4 border-primary pl-6 py-4 my-6 italic text-lg bg-muted/30 rounded-r">
            {parsed}
          </blockquote>
        )
        continue
      }

      // Handle list items
      if (line.trim().startsWith('- ')) {
        inList = true
        listItems.push(line.trim().slice(2))
        continue
      }

      // Regular paragraph
      if (!inList && line.trim()) {
        flushList()
        const parsed = parseInlineElements(line)
        elements.push(
          <p key={key++} className="text-lg leading-relaxed mb-4 text-foreground/90">
            {parsed}
          </p>
        )
      }
    }

    flushList()
    return elements
  }

  // Helper to parse inline elements (links, ins tags)
  const parseInlineElements = (text: string): React.ReactNode[] => {
    const parts: React.ReactNode[] = []
    let remaining = text
    let partKey = 0

    while (remaining.length > 0) {
      // Check for ins tags with links
      const insMatch = remaining.match(/<ins>\[([^\]]+)\]\(([^)]+)\)<\/ins>/)
      if (insMatch && insMatch.index !== undefined) {
        // Add text before the match
        if (insMatch.index > 0) {
          parts.push(remaining.substring(0, insMatch.index))
        }
        // Add the link
        parts.push(
          <a
            key={partKey++}
            href={insMatch[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline font-medium underline decoration-primary/50"
          >
            {insMatch[1]}
          </a>
        )
        remaining = remaining.substring(insMatch.index + insMatch[0].length)
        continue
      }

      // Check for regular markdown links
      const linkMatch = remaining.match(/\[([^\]]+)\]\(([^)]+)\)/)
      if (linkMatch && linkMatch.index !== undefined) {
        if (linkMatch.index > 0) {
          parts.push(remaining.substring(0, linkMatch.index))
        }
        parts.push(
          <a
            key={partKey++}
            href={linkMatch[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline font-medium"
          >
            {linkMatch[1]}
          </a>
        )
        remaining = remaining.substring(linkMatch.index + linkMatch[0].length)
        continue
      }

      // No more matches, add remaining text
      parts.push(remaining)
      break
    }

    return parts
  }

  return <div className="prose prose-lg max-w-none">{renderContent()}</div>
}
