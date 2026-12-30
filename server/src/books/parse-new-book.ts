import { BadRequestException } from '@nestjs/common';
import type { NewBook } from './book.js';

// Тот же предел задан в форме: maxLength в client/src/components/BookForm.tsx
const MAX_TEXT_LENGTH = 200;

function readText(
  value: unknown,
  emptyMessage: string,
  tooLongMessage: string,
): string {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new BadRequestException(emptyMessage);
  }

  const text = value.trim();
  if (text.length > MAX_TEXT_LENGTH) {
    throw new BadRequestException(tooLongMessage);
  }
  return text;
}

/** Превращает тело запроса в данные книги или отвечает 400. */
export function parseNewBook(body: unknown): NewBook {
  // Тела может не быть вовсе, поэтому подставляем пустой объект
  const { title, author } = (body ?? {}) as Record<string, unknown>;

  return {
    title: readText(
      title,
      'Введите название книги',
      `Название книги не должно быть длиннее ${MAX_TEXT_LENGTH} символов`,
    ),
    author: readText(
      author,
      'Введите автора книги',
      `Имя автора не должно быть длиннее ${MAX_TEXT_LENGTH} символов`,
    ),
  };
}
