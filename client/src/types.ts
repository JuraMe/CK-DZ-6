export interface Book {
  id: string
  title: string
  author: string
}

export type NewBook = Omit<Book, 'id'>

export type LoadStatus = 'loading' | 'ready' | 'error'
