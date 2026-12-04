import { library_db } from "../dataBase/libraryDB.js";

// Task 2: create both tables (IF NOT EXISTS = no error on second run)
library_db.exec(`
  CREATE TABLE IF NOT EXISTS authors (
    author_id INTEGER PRIMARY KEY,
    name TEXT,
    country TEXT
  )
`);

library_db.exec(`
  CREATE TABLE IF NOT EXISTS books (
    book_id INTEGER PRIMARY KEY,
    title TEXT,
    price INTEGER,
    year INTEGER,
    author_id INTEGER REFERENCES authors(author_id)
  )
`);

// Task 3: one prepared command, print each new id
// const addAuthor = library_db.prepare("INSERT INTO authors (name, country) VALUES (?, ?)");
// console.log("author id:", addAuthor.run("Meera Rao", "India").lastInsertRowid);    // 1
// console.log("author id:", addAuthor.run("Arjun Das", "India").lastInsertRowid);    // 2
// console.log("author id:", addAuthor.run("Lucas Silva", "Brazil").lastInsertRowid); // 3
// console.log("author id:", addAuthor.run("Emma Clarke", "UK").lastInsertRowid);     // 4
// console.log("author id:", addAuthor.run("Oliver Grant", "UK").lastInsertRowid);    // 5

// Task 4: one prepared command, author_id from the ids above
// const addBook = library_db.prepare("INSERT INTO books (title, price, year, author_id) VALUES (?, ?, ?, ?)");
// console.log("book id:", addBook.run("River Song", 350, 2015, 1).lastInsertRowid);   // 1
// console.log("book id:", addBook.run("Silent Hills", 420, 2019, 1).lastInsertRowid); // 2
// console.log("book id:", addBook.run("Monsoon Days", 280, 2012, 2).lastInsertRowid); // 3
// console.log("book id:", addBook.run("City Lights", 500, 2021, 2).lastInsertRowid);  // 4
// console.log("book id:", addBook.run("Ocean Path", 600, 2018, 3).lastInsertRowid);   // 5
// console.log("book id:", addBook.run("Desert Wind", 450, 2023, 3).lastInsertRowid);  // 6
// console.log("book id:", addBook.run("Hidden Key", 380, 2016, 4).lastInsertRowid);   // 7

// Task 5: no author = JavaScript null (no quotes)
// console.log("book id:", addBook.run("Untitled Draft", 150, 2024, null).lastInsertRowid); // 8

// Task 6: author 50 does not exist
// addBook.run("Test", 100, 2020, 50);
// Result: SqliteError: FOREIGN KEY constraint failed
// Why: foreign_keys is ON, and there is no row in authors with author_id 50.

// Task 7: after the first run, comment out Tasks 3, 4 and 5.

// Task 8: cheapest first
// const t8 = library_db.prepare("SELECT * FROM books ORDER BY price").all();
// console.log("t8 :>> ", t8);

// Task 9: single object -> .get()
// const t9 = library_db.prepare("SELECT title, price FROM books ORDER BY price DESC LIMIT 1").get();
// console.log("t9 :>> ", t9); // { title: 'Ocean Path', price: 600 }

// Task 10: "after 2018" -> > (2018 not included), "less than 500" -> <
// const t10 = library_db.prepare("SELECT * FROM books WHERE year > ? AND price < ?").all(2018, 500);
// console.log("t10 :>> ", t10); // Silent Hills, Desert Wind, Untitled Draft

// Task 11: 300 to 450 including both -> BETWEEN, newest first -> DESC
// const t11 = library_db.prepare("SELECT * FROM books WHERE price BETWEEN ? AND ? ORDER BY year DESC").all(300, 450);
// console.log("t11 :>> ", t11); // Desert Wind, Silent Hills, Hidden Key, River Song

// Task 12: contains "s", any case (LIKE ignores case)
// const t12 = library_db.prepare("SELECT * FROM books WHERE title LIKE ?").all("%s%");
// console.log("t12 :>> ", t12);

// Task 13: no author -> IS NULL (never = NULL)
// const t13 = library_db.prepare("SELECT * FROM books WHERE author_id IS NULL").all();
// console.log("t13 :>> ", t13); // Untitled Draft

// Task 14: India or UK
// const t14 = library_db.prepare("SELECT * FROM authors WHERE country = ? OR country = ?").all("India", "UK");
// console.log("t14 :>> ", t14); // Meera, Arjun, Emma, Oliver

// Task 15: OFFSET = (page - 1) x per page = (2 - 1) x 3 = 3
// const t15 = library_db.prepare("SELECT * FROM books ORDER BY title LIMIT 3 OFFSET 3").all();
// console.log("t15 :>> ", t15); // Monsoon Days, Ocean Path, River Song

// Task 16: only the 3rd cheapest -> skip 2, take 1, single object
// const t16 = library_db.prepare("SELECT * FROM books ORDER BY price LIMIT 1 OFFSET 2").get();
// console.log("t16 :>> ", t16); // River Song (350)

// Task 17: "before 2016" -> year < 2016
// const t17 = library_db.prepare("UPDATE books SET price = price + ? WHERE year < ?").run(50, 2016);
// console.log("t17 changed :>> ", t17.changes); // 2 (River Song -> 400, Monsoon Days -> 330)

// Task 18:Change the title of "Untitled Draft" to "First Light" and its price to 200, in one update, using its id.
// const draft = library_db.prepare("SELECT book_id FROM books WHERE title = ?").get("Untitled Draft") as { book_id: number };
// const t18 = library_db.prepare("UPDATE books SET title = ?, price = ? WHERE book_id = ?").run("First Light", 200, draft.book_id);
// console.log("t18 changed :>> ", t18.changes); // 1

// Task 19: delete, print changes, then a NEW query to show all books
// const t19 = library_db.prepare("DELETE FROM books WHERE price < ?").run(300);
// console.log("t19 deleted :>> ", t19.changes); // 1 (First Light, price 200)
// console.log("books after delete :>> ", library_db.prepare("SELECT * FROM books").all()); // 7 books

// Task 20: one summary -> .get()
const t20 = library_db.prepare("SELECT COUNT(*) AS total FROM books").get();
console.log("t20 :>> ", t20); // { total: 7 }

// Task 21: Show the total, average (rounded to 2 decimals), highest, and lowest price, in one query.
// const t21 = library_db.prepare(`
//   SELECT SUM(price) AS total_price,
//          ROUND(AVG(price), 2) AS avg_price,
//          MAX(price) AS highest,
//          MIN(price) AS lowest
//   FROM books
// `).get();
// console.log("t21 :>> ", t21); // { total_price: 3080, avg_price: 440, highest: 600, lowest: 330 }

// Task 22: Show how many authors are from each country.
// const t22 = library_db.prepare(`
//   SELECT country, COUNT(*) AS total
//   FROM authors
//   GROUP BY country
// `).all();
// console.log("t22 :>> ", t22); // Brazil 1, India 2, UK 2

// Task 23: Show each publishing year and how many books came out that year, only years with more than 1 book.
// const t23 = library_db.prepare(`
//   SELECT year, COUNT(*) AS total
//   FROM books
//   GROUP BY year
//   HAVING COUNT(*) > 1
// `).all();
// console.log("t23 :>> ", t23); // [] (every year has only one book, so this is correct)

// Task 24: Show each book's title with its author's name. Only books that have an author.
// const t24 = library_db.prepare(`
//   SELECT b.title, a.name
//   FROM books b
//   JOIN authors a ON a.author_id = b.author_id
// `).all();
// console.log("t24 :>> ", t24); // 7 rows

// Task 25: Show all books with their author's name, including books with no author.
// const t25 = library_db.prepare(`
//   SELECT b.title, a.name
//   FROM books b
//   LEFT JOIN authors a ON a.author_id = b.author_id
// `).all();
// console.log("t25 :>> ", t25);
// Same 7 rows right now, because First Light (no author) was deleted in Task 19.
// A book with no author would appear here with name: null.

// Task 26:Show all authors with their book titles, including authors with no books.
// const t26 = library_db.prepare(`
//   SELECT a.name, b.title
//   FROM authors a
//   LEFT JOIN books b ON a.author_id = b.author_id
// `).all();
// console.log("t26 :>> ", t26); // includes { name: 'Oliver Grant', title: null }

// Task 27: Show only authors who have no books.
// const t27 = library_db.prepare(`
//   SELECT a.name
//   FROM authors a
//   LEFT JOIN books b ON a.author_id = b.author_id
//   WHERE b.book_id IS NULL
// `).all();
// console.log("t27 :>> ", t27); // [ { name: 'Oliver Grant' } ]

// Task 28: Show the title, price and author name of books by Indian authors, most expensive first.
// const t28 = library_db.prepare(`
//   SELECT b.title, b.price, a.name
//   FROM books b
//   JOIN authors a ON a.author_id = b.author_id
//   WHERE a.country = ?
//   ORDER BY b.price DESC
// `).all("India");
// console.log("t28 :>> ", t28); // City Lights 500, Silent Hills 420, River Song 400, Monsoon Days 330

// Task 29: Show each author's name and how many books they wrote. Authors with no books should not appear.
// const t29 = library_db.prepare(`
//   SELECT a.name, COUNT(b.book_id) AS total_books
//   FROM authors a
//   JOIN books b ON a.author_id = b.author_id
//   GROUP BY a.name
// `).all();
// console.log("t29 :>> ", t29); // Arjun 2, Emma 1, Lucas 2, Meera 2

// Task 30: Show every author and how many books they wrote, including authors with 0 books.
// const t30 = library_db.prepare(`
//   SELECT a.name, COUNT(b.book_id) AS total_books
//   FROM authors a
//   LEFT JOIN books b ON a.author_id = b.author_id
//   GROUP BY a.name
// `).all();
// console.log("t30 :>> ", t30); // same as t29 + { name: 'Oliver Grant', total_books: 0 }

// Task 31: Show each country and the total price of books by authors from that country, only countries where the total is above 800.
// const t31 = library_db.prepare(`
//   SELECT a.country, SUM(b.price) AS total_price
//   FROM authors a
//   JOIN books b ON a.author_id = b.author_id
//   GROUP BY a.country
//   HAVING SUM(b.price) > ?
// `).all(800);
// console.log("t31 :>> ", t31); // Brazil 1050, India 1650 (UK is only 380)

// Task 32: Show the author whose books have the highest average price, as a single object.
// const t32 = library_db.prepare(`
//   SELECT a.name, AVG(b.price) AS avg_price
//   FROM authors a
//   JOIN books b ON a.author_id = b.author_id
//   GROUP BY a.name
//   ORDER BY avg_price DESC
//   LIMIT 1
// `).get();
// console.log("t32 :>> ", t32); // { name: 'Lucas Silva', avg_price: 525 }

// Task 33: For each author, show their newest book's title and year.
// (SQLite only: with MAX/MIN, the other columns come from that same row)
// const t33 = library_db.prepare(`
//   SELECT a.name, b.title, MAX(b.year) AS year
//   FROM authors a
//   JOIN books b ON a.author_id = b.author_id
//   GROUP BY a.name
// `).all();
// console.log("t33 :>> ", t33);
// Arjun - City Lights 2021, Emma - Hidden Key 2016,
// Lucas - Desert Wind 2023, Meera - Silent Hills 2019

// Task 34: Oliver Grant writes "First Light". Connect that book to him, then run Task 27 again. What changed?
// then connect it to Oliver Grant (author_id 5) using its id.
// const firstLight = addBook.run("First Light", 200, 2024, null);
// const t34 = library_db.prepare("UPDATE books SET author_id = ? WHERE book_id = ?").run(5, firstLight.lastInsertRowid);
// console.log("t34 changed :>> ", t34.changes); // 1
// console.log("t27 again :>> ", library_db.prepare(`
//   SELECT a.name
//   FROM authors a
//   LEFT JOIN books b ON a.author_id = b.author_id
//   WHERE b.book_id IS NULL
// `).all());
// Result: []  -> Oliver Grant now has a book, so no author is left without books.

// Task 35: Try deleting Meera Rao from authors. What happens, and why?
// library_db.prepare("DELETE FROM authors WHERE name = ?").run("Meera Rao");
// Result: SqliteError: FOREIGN KEY constraint failed
// Why: River Song and Silent Hills still point to Meera Rao (author_id 1).
// Deleting her would leave those books pointing to nothing (orphans),
// so with foreign_keys ON, SQLite refuses.


// Task 36
//
// 1) "SELECT b.title, a.name FROM books b JOIN authors a"
//    No ON. Every book is paired with every author (8 books x 5 authors = 40 rows).
//    Fix: ... JOIN authors a ON a.author_id = b.author_id
//
// 2) "SELECT title, COUNT(*) FROM books GROUP BY author_id"
//    title is not grouped and not an aggregate. One author has several books,
//    so SQLite shows a random title. Select only author_id and COUNT(*).
//
// 3) "UPDATE books SET price = ? AND year = ? WHERE book_id = ?"
//    AND inside SET. SQLite reads it as price = (? AND (year = ?)), so price
//    becomes 0 or 1 and year never changes. Fix: SET price = ?, year = ?
//
// 4) "SELECT * FROM books WHERE author_id = NULL"
//    = NULL is never true, so it always returns []. Fix: WHERE author_id IS NULL
//
// 5) "SELECT a.name, COUNT(*) FROM authors a LEFT JOIN books b ON ... GROUP BY a.name"
//    COUNT(*) counts the empty row an author with no books gets from LEFT JOIN,
//    so that author shows 1 instead of 0. Fix: COUNT(b.book_id)

// Task 37 (the table written FIRST keeps all its rows)
//
// 1) authors a LEFT JOIN books b
//    Every author is kept. An author with no books appears with title: null.
//    A book with no author does NOT appear.
//
// 2) books b LEFT JOIN authors a
//    Every book is kept. A book with no author appears with name: null.
//    An author with no books does NOT appear.
//
// 3) books b JOIN authors a
//    Only matching pairs. No author without books, no book without an author.
//
// Same tables and same ON rule; only which side keeps its unmatched rows changes.