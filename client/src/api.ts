import type { Book, NewBook } from './types.ts'

const BOOKS_URL = '/api/books'

/** Текст ошибки: для 4xx берём сообщение NestJS, для остального — общее. */
async function readErrorMessage(response: Response): Promise<string> {
  if (response.status >= 400 && response.status < 500) {
    const body: unknown = await response.json().catch(() => null)
    if (body && typeof body === 'object' && 'message' in body && typeof body.message === 'string') {
      return body.message
    }
  }
  return `Сервер недоступен или ответил ошибкой (HTTP ${response.status})`
}

async function request<T>(init?: RequestInit): Promise<T> {
  let response: Response
  try {
    response = await fetch(BOOKS_URL, init)
  } catch {
    // Сюда попадает только сетевой сбой: ответы 400 и 500 промис не отклоняют
    throw new Error('Нет связи с сервером')
  }

  if (!response.ok) {
    throw new Error(await readErrorMessage(response))
  }
  return (await response.json()) as T
}

export function fetchBooks(): Promise<Book[]> {
  return request<Book[]>()
}

export function createBook(newBook: NewBook): Promise<Book> {
  return request<Book>({
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newBook),
  })
}
