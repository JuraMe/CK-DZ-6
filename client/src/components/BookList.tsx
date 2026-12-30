import type { Book } from '../types.ts'

interface BookListProps {
  books: Book[]
  emptyText: string
}

export function BookList({ books, emptyText }: BookListProps) {
  if (books.length === 0) {
    return <p className="empty">{emptyText}</p>
  }

  return (
    <ul className="books">
      {books.map((book) => (
        <li key={book.id}>
          <strong>{book.title}</strong>
          <span>{book.author}</span>
        </li>
      ))}
    </ul>
  )
}
