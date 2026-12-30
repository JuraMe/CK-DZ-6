import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import type { Book, NewBook } from './book.js';

@Injectable()
export class BooksService {
  // Данные живут в памяти процесса и очищаются при его перезапуске
  private readonly books: Book[] = [];

  findAll(): Book[] {
    return this.books;
  }

  create(newBook: NewBook): Book {
    // UUID не повторится после перезапуска, в отличие от счётчика с единицы
    const book: Book = { id: randomUUID(), ...newBook };
    this.books.push(book);
    return book;
  }
}
