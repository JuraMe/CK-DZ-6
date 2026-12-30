import { useState } from 'react'
import type { FormEvent } from 'react'
import type { NewBook } from '../types.ts'

const MAX_FIELD_LENGTH = 200

interface BookFormProps {
  disabled: boolean
  onAdd: (newBook: NewBook) => Promise<void>
}

export function BookForm({ disabled, onAdd }: BookFormProps) {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const newBook = { title: title.trim(), author: author.trim() }
    if (!newBook.title) {
      setError('Введите название книги')
      return
    }
    if (!newBook.author) {
      setError('Введите автора книги')
      return
    }

    setError('')
    setSending(true)
    try {
      await onAdd(newBook)
      setTitle('')
      setAuthor('')
    } catch (reason) {
      // Введённые значения остаются в полях: отправку можно повторить
      const details = reason instanceof Error ? reason.message : 'неизвестная ошибка'
      setError(`Книга не добавлена. ${details}`)
    } finally {
      setSending(false)
    }
  }

  return (
    <form className="panel" onSubmit={handleSubmit} noValidate>
      <h2>Новая книга</h2>
      <div className="fields">
        <label>
          Название
          <input
            name="title"
            value={title}
            maxLength={MAX_FIELD_LENGTH}
            disabled={sending}
            autoComplete="off"
            onChange={(event) => setTitle(event.target.value)}
          />
        </label>
        <label>
          Автор
          <input
            name="author"
            value={author}
            maxLength={MAX_FIELD_LENGTH}
            disabled={sending}
            autoComplete="off"
            onChange={(event) => setAuthor(event.target.value)}
          />
        </label>
      </div>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" disabled={disabled || sending}>
        {sending ? 'Добавляем…' : 'Добавить'}
      </button>
    </form>
  )
}
