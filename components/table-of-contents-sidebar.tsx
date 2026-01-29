'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

interface TableOfContentsItem {
  id: string
  text: string
  level: number
}

interface TableOfContentsSidebarProps {
  items: TableOfContentsItem[]
}

export function TableOfContentsSidebar({ items }: TableOfContentsSidebarProps) {
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: '-100px 0px -80% 0px' }
    )

    items.forEach((item) => {
      const element = document.getElementById(item.id)
      if (element) {
        observer.observe(element)
      }
    })

    return () => observer.disconnect()
  }, [items])

  const handleClick = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      const offset = 100
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  return (
    <nav className="sticky top-24 hidden lg:block">
      <h4 className="text-sm font-semibold mb-4 text-foreground">On this page</h4>
      <ul className="space-y-2 text-sm border-l-2 border-border">
        {items.map((item) => (
          <li
            key={item.id}
            className={cn(
              'transition-colors',
              item.level === 3 && 'pl-4'
            )}
          >
            <button
              onClick={() => handleClick(item.id)}
              className={cn(
                'block w-full text-left py-1 px-4 -ml-[2px] border-l-2 transition-colors',
                activeId === item.id
                  ? 'border-primary text-primary font-medium'
                  : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
              )}
            >
              {item.text}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
