import { useEffect, useState } from 'react'
import { createBook, fetchBooks } from './api.ts'
import { BookForm } from './components/BookForm.tsx'
import { BookList } from './components/BookList.tsx'
import { BookSearch } from './components/BookSearch.tsx'
import type { Book, LoadStatus, NewBook } from './types.ts'

function matches(book: Book, query: string): boolean {
  const text = query.trim().toLowerCase()
  return book.title.toLowerCase().includes(text) || book.author.toLowerCase().includes(text)
}

export default function App() {
  const [books, setBooks] = useState<Book[]>([])
  const [status, setStatus] = useState<LoadStatus>('loading')
  const [attempt, setAttempt] = useState(0)
  const [query, setQuery] = useState('')

  useEffect(() => {
    // Флаг не даёт устаревшему ответу перезаписать состояние
    let ignore = false

    async function loadBooks() {
      try {
        const loaded = await fetchBooks()
        if (ignore) return
        setBooks(loaded)
        setStatus('ready')
      } catch {
        if (!ignore) setStatus('error')
      }
    }

    void loadBooks()
    return () => {
      ignore = true
    }
  }, [attempt])

  function reload() {
    setStatus('loading')
    setAttempt((current) => current + 1)
  }

  async function handleAdd(newBook: NewBook) {
    const created = await createBook(newBook)
    // Сбрасываем поиск, чтобы новая запись не оказалась скрыта фильтром
    setQuery('')
    if (status === 'ready') {
      setBooks((current) => [...current, created])
    } else {
      // Список ещё не был получен: берём его целиком с сервера
      reload()
    }
  }

  const visibleBooks = books.filter((book) => matches(book, query))

  return (
    <main className="page">
      <header>
        <h1>Книги к прочтению</h1>
        <p className="lead">Запишите книгу, чтобы не забыть о ней.</p>
      </header>

      <BookForm disabled={status === 'loading'} onAdd={handleAdd} />

      <section className="panel" aria-labelledby="list-title">
        <h2 id="list-title">Список</h2>

        {status === 'loading' && <p role="status">Загрузка книг…</p>}

        {status === 'error' && (
          <div role="alert">
            <p className="error">Не удалось загрузить книги</p>
            <button type="button" className="secondary" onClick={reload}>
              Повторить загрузку
            </button>
          </div>
        )}

        {status === 'ready' && (
          <>
            {books.length > 0 && (
              <BookSearch
                query={query}
                found={visibleBooks.length}
                total={books.length}
                onChange={setQuery}
              />
            )}
            <BookList
              books={visibleBooks}
              emptyText={books.length === 0 ? 'Список пока пуст' : 'Ничего не найдено'}
            />
          </>
        )}
      </section>
    </main>
  )
}
