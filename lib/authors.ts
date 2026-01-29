export interface Author {
  id: string
  name: string
  title: string
  image?: string
  bio?: string
}

export const authors: Record<string, Author> = {
  thevenin: {
    id: 'thevenin',
    name: 'Thevenin Team',
    title: 'Platform Engineering Team',
    bio: 'The team behind Thevenin Platform, building tools for modern infrastructure.'
  },
  golivieri: {
    id: 'golivieri',
    name: 'Gabriel Olivieri',
    title: 'CEO and Founder of Thevenin | Seasoned Platform Engineer',
    image: '/teams/gabriel-olivieri.webp',
    bio: 'Gabriel is the CEO and Founder of Thevenin, with extensive experience in platform engineering and cloud infrastructure.'
  }
}

export function getAuthor(id: string): Author | undefined {
  return authors[id]
}
