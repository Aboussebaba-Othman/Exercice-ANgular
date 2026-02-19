import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Book } from '../models/book.model';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './book-list.html',
  styleUrls: ['./book-list.css'],
})
export class BookList {
  search = '';
  books: Book[] = [
    {
      id: 1,
      title: 'Babel',
      author: 'Othman',
      available: true,
      category: 'history',
      publishedYear: 2008,
      isbn: '978-0-13-235088-4',
      rating: 5,
    },
    {
      id: 2,
      title: 'la boite a mervielle',
      author: 'vector higo',
      available: false,
      category: 'histoire',
      publishedYear: 1949,
      isbn: '978-0-452-28423-4',
      rating: 4,
    },
    {
      id: 3,
      title: 'The Pragmatic Programmer',
      author: 'Andrew Hunt',
      available: true,
      category: 'Programming',
      publishedYear: 1999,
      isbn: '978-0-201-61622-4',
      rating: 5,
    },
    {
      id: 4,
      title: 'sere ta vie',
      author: 'Yuval Noah Harari',
      available: true,
      category: 'History',
      publishedYear: 2011,
      isbn: '978-0-06-231609-7',
      rating: 4,
    },
    {
      id: 5,
      title: "The Little Prince",
      author: 'Antoine de Saint-Exupéry',
      available: false,
      category: 'Fiction',
      publishedYear: 1943,
      isbn: '978-0-15-601219-5',
      rating: 5,
    },
  ];
  get charCount(): number {
    return this.search ? this.search.length : 0;
  }

  get filteredBooks(): Book[] {
    const q = this.search && this.search.trim().toLowerCase();
    if (!q) return this.books;
    return this.books.filter((b) => b.title.toLowerCase().includes(q));
  }

  toggleAvailability(book: Book): void {
    book.available = !book.available;
  }

  get totalAvailable(): number {
    return this.books.filter((b) => b.available).length;
  }

  onSearch(): void {}
}
