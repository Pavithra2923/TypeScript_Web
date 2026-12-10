import { app_db } from "../dataBase/appDB.js";

// column_name TYPE NOT NULL
app_db.exec(`CREATE TABLE IF NOT EXISTS users (
    user_id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    city TEXT
    )`)

// column_name TYPE UNIQUE
app_db.exec(`CREATE TABLE IF NOT EXISTS accounts (
    account_id INTEGER PRIMARY KEY,
    email TEXT NOT NULL UNIQUE
    )`)

// column_name TYPE DEFAULT value
app_db.exec(`CREATE TABLE IF NOT EXISTS products (
    product_id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    stock INTEGER DEFAULT 0,
    status TEXT DEFAULT 'active',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`);

// CURRENT_TIMESTAMP fills in the date and time automatically. It's in UTC, so it will look about 5½ hours behind your clock in India.

// The trap: DEFAULT is used only when you leave the column out of the INSERT.
//  If you pass null yourself, SQLite stores null, not the default:

// app_db.prepare("INSERT INTO products (name, stock) VALUES (?, ?)").run("Book", null);



// column_name TYPE CHECK (condition)
app_db.exec(`
  CREATE TABLE IF NOT EXISTS members (
    member_id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    age INTEGER CHECK (age >= 18),
    fee INTEGER CHECK (fee > 0),
    plan TEXT CHECK (plan IN ('basic', 'gold', 'platinum'))
  )
`);

const addMember = app_db.prepare("INSERT INTO members (name, age, fee, plan) VALUES (?, ?, ?, ?)");
// addMember.run("Arun", 25, 1500, "gold");     // ✅
// addMember.run("Bala", 15, 1500, "gold");     // ❌ CHECK constraint failed: age >= 18
// addMember.run("Chitra", 30, 1500, "silver"); // ❌ CHECK constraint failed: plan IN (...)



// Catching errors so the program doesn't stop
// try {
//   addAccount.run("pavi@mail.com");
//   console.log("Account created");
// } catch (err) {
//   console.log("Could not save:", (err as Error).message);
// }
// console.log("Program keeps running");


// ON DELETE: what happens to connected rows

// column INTEGER REFERENCES other_table(id) ON DELETE CASCADE
// column INTEGER REFERENCES other_table(id) ON DELETE SET NULL

// app_db.exec(`
//   CREATE TABLE IF NOT EXISTS posts (
//     post_id INTEGER PRIMARY KEY,
//     title TEXT NOT NULL,
//     user_id INTEGER REFERENCES users(user_id) ON DELETE CASCADE
//   )
// `);

// app_db.prepare("INSERT INTO posts (title, user_id) VALUES (?, ?)").run("My first post", 1);
// app_db.prepare("DELETE FROM users WHERE user_id = ?").run(1);
// console.log(app_db.prepare("SELECT * FROM posts").all());   // [] — the post was deleted with its user


// ALTER TABLE: change a table that already exists

// add a column
// app_db.exec("ALTER TABLE users ADD COLUMN phone TEXT");

// // rename a column
// app_db.exec("ALTER TABLE users RENAME COLUMN city TO home_city");

// // remove a column
// app_db.exec("ALTER TABLE users DROP COLUMN phone");

// // rename the whole table
// app_db.exec("ALTER TABLE users RENAME TO customers");
// You can't add a UNIQUE or PRIMARY KEY column this way.
// A NOT NULL column needs a DEFAULT, because the existing rows need some value: 
// ALTER TABLE users ADD COLUMN status TEXT NOT NULL DEFAULT 'active'.
// Running the same ADD COLUMN twice gives duplicate column name, so run it once and then comment it out, just like inserts.


// DROP TABLE: delete a whole table
// app_db.exec("DROP TABLE IF EXISTS old_logs"); 