import { BadRequestException } from '@nestjs/common';
import type { NewBook } from './book.js';

function readText(value: unknown, message: string): string {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new BadRequestException(message);
  }
  return value.trim();
}

/** Превращает тело запроса в данные книги или отвечает 400. */
export function parseNewBook(body: unknown): NewBook {
  // Тела может не быть вовсе, поэтому подставляем пустой объект
  const { title, author } = (body ?? {}) as Record<string, unknown>;

  return {
    title: readText(title, 'Введите название книги'),
    author: readText(author, 'Введите автора книги'),
  };
}
