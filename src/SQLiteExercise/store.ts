import { store_db } from '../dataBase/storeDB.js';

store_db.exec(`CREATE TABLE IF NOT EXISTS customers (
    customer_id  INTEGER PRIMARY KEY, 
    name TEXT NOT NULL, 
    email TEXT NOT NULL UNIQUE, 
    age INTEGER CHECK (age >= 18), 
    city TEXT DEFAULT 'Chennai', 
    joined_at TEXT DEFAULT CURRENT_TIMESTAMP
)`)

store_db.exec(`CREATE TABLE IF NOT EXISTS categories (
    category_id INTEGER PRIMARY KEY,
    name  TEXT NOT NULL UNIQUE
)`)

store_db.exec(`CREATE TABLE IF NOT EXISTS products (
    product_id INTEGER PRIMARY KEY,
    name TEXT NOT NULL, 
    price INTEGER NOT NULL CHECK (price > 0),
    stock INTEGER DEFAULT 0 CHECK (stock >= 0), 
    category_id INTEGER REFERENCES categories(category_id) ON DELETE SET NULL
    )`)

store_db.exec(`CREATE TABLE IF NOT EXISTS orders (
    order_id INTEGER PRIMARY KEY,
    customer_id INTEGER NOT NULL REFERENCES customers(customer_id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES  products(product_id),
    quantity INTEGER CHECK (quantity BETWEEN 1 AND 10 ),
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'shipped' , 'delivered'))
)`)

// 3 Insert these categories: Stationery, Electronics, Kitchen.
// const insert = store_db.prepare(`INSERT INTO categories (name) VALUES (?)`)
// insert.run("Stationery")
// insert.run("Electronics")
// insert.run("Kitchen")

// 4 Insert these customers, printing each new id:
// const insert = store_db.prepare(`INSERT INTO customers (name,email,age,city) VALUES (?,?,?,?)`)
// console.log(insert.run("Pavi", "pavi@mail.com",  24,  "Madurai").lastInsertRowid);
// console.log(insert.run("Ravi", "ravi@mail.com",  30, null).lastInsertRowid)
// console.log(insert.run("Meena", "meena@mail.com",  19,  "Coimbatore").lastInsertRowid);
// correct answer
// const insert = store_db.prepare("INSERT INTO customers (name, email, age, city) VALUES (?, ?, ?, ?)");
// insert.run("Pavi", "pavi@mail.com", 24, "Madurai");
// const insertNoCity = store_db.prepare("INSERT INTO customers (name, email, age) VALUES (?, ?, ?)");
// insertNoCity.run("Ravi", "ravi@mail.com", 30);    // city → 'Chennai'


// 5 Insert these products:
// const insert = store_db.prepare(`INSERT INTO products (name,price,stock,category_id) VALUES (?,?,?,?)`)
// insert.run("Pen", 10,  100, 1)
// insert.run("Notebook", 50, 40, 1)
// insert.run("Mouse", 500, 0,2)
// insert.run("Bottle", 200, 25, 3)

// 6 Insert these orders:
// const insert = store_db.prepare(`INSERT INTO orders (customer_id,quantity,product_id,status) VALUES (?,?,?,?)`)
store_db.prepare("UPDATE customers SET city = ? WHERE city IS NULL").run("Chennai");
store_db.prepare("UPDATE orders SET status = ? WHERE status IS NULL").run("pending");
// insert.run(1, 2 ,1,  'shipped')
// insert.run(1, 1 ,3, null)
// insert.run(2, 3 ,2, 'delivered')
// insert.run(3, 1 ,4, null)

// 7 Show all customers and all products. Check that Ravi's city, Mouse's stock, every joined_at, and the order statuses got their default values. 
// const show_cust = store_db.prepare(`SELECT * FROM customers`).all()
// console.log('show_cust :>> ', show_cust);
// const show_prod = store_db.prepare(`SELECT * FROM products`).all()
// console.log('show_prod :>> ', show_prod);
// const show_orders = store_db.prepare(`SELECT * FROM orders`).all()
// console.log('show_orders :>> ', show_orders);


// store_db.prepare("UPDATE orders SET status = NULL WHERE order_id = ?").run(2)
// store_db.prepare("UPDATE orders SET status = NULL WHERE order_id = ?").run(4)
// const rows = store_db.prepare(
//   "SELECT order_id, COALESCE(status, 'skipped') AS status FROM orders"
// ).all()
// console.log('rows :>> ', rows);

// 8 Insert a customer with no name.
// try{
// const show = store_db.prepare(`INSERT INTO customers (name) VALUES (?)`).run(null)
// console.log('show :>> ', show); 
// }catch (err) {
//   console.log("Could not save:", (err as Error).message);
// }

// 9 Insert a customer with the email pavi@mail.com again.
// try{
// const show = store_db.prepare(`INSERT INTO customers (name,email) VALUES (?,?)`).run("aarthi","pavi@mail.com")
// console.log('show :>> ', show); 
// }catch (err) {
//   console.log("Could not save:", (err as Error).message);
// }

// 10 Insert a customer aged 16.
// try{
//     const show = store_db.prepare(`INSERT INTO customers (name,email,age) VALUES (?,?,?)`).run("aarthi","test@gmail.com",16)
//     console.log('show :>> ', show);
// }catch (err) {
//   console.log("Could not save:", (err as Error).message);
// }

// 11 Insert a product with price 0.
// try{
//     const show = store_db.prepare(`INSERT INTO products (name,price) VALUES (?,?)`).run("keys",0)
//     console.log('show :>> ', show);
// }catch (err) {
//   console.log("Could not save:", (err as Error).message);
// }

// 12 Insert a product with stock −5.
// try{
//     const show = store_db.prepare(`INSERT INTO products (name,price,stock) VALUES (?,?,?)`).run("keys",10,-5)
//     console.log('show :>> ', show);
// }catch (err) {
//   console.log("Could not save:", (err as Error).message);
// }

// 13 Insert a category called Kitchen again.
// try{
//     const insert = store_db.prepare(`INSERT INTO categories (name) VALUES (?)`)
//     console.log('insert :>> ', insert.run("Kitchen"));
// }catch (err) {
//   console.log("Could not save:", (err as Error).message);
// }

// 14 Insert an order with quantity 15.
// try{
//     const insert = store_db.prepare(`INSERT INTO orders (customer_id,product_id,quantity) VALUES (?,?,?)`)
//     console.log('insert :>> ', insert.run(1,1,15));
// }catch (err) {
//   console.log("Could not save:", (err as Error).message);
// }

// 15 Insert an order with status cancelled.
// try{
//     const insert = store_db.prepare(`INSERT INTO orders (customer_id,product_id,quantity,status) VALUES (?,?,?,?)`)
//     console.log('insert :>> ', insert.run(1,1,10,'cancelled'));
// }catch (err) {
//   console.log("Could not save:", (err as Error).message);
// }

// 16 Insert an order for customer id 99.
// try{
//     const insert = store_db.prepare(`INSERT INTO orders (customer_id,product_id,quantity,status) VALUES (?,?,?,?)`)
//     console.log('insert :>> ', insert.run(99,1,10,'shipped'));
// }catch (err) {
//   console.log("Could not save:", (err as Error).message);
// }

// 17 Insert an order with no customer.
// try{
//     const insert = store_db.prepare(`INSERT INTO orders (customer_id,product_id,quantity,status) VALUES (?,?,?,?)`)
//     console.log('insert :>> ', insert.run(null,1,10,'shipped'));
// }catch (err) {
//   console.log("Could not save:", (err as Error).message);
// }

// 18 Insert a product called Stapler with price 80 and pass null for stock on purpose. What is its stock: 0 or null? Why?
// set null because 0 is replaced even dont pass that remain 0

// 19 Insert a customer with no age at all. Does the age rule stop it? Why or why not? 
// try{
//         // const show = store_db.prepare(`INSERT INTO customers (name,email,age) VALUES (?,?,?)`).run("aarthi","test@gmail.com",null)
//     // console.log('show :>> ', show); because that type is not null check that condition only so null is llowed
// }catch (err) {
//   console.log("Could not save:", (err as Error).message);
// }

// 20 Insert two customers with different emails but the same name, "Arun". Does it work? Which rule would stop it, 
// and should it?
// try{
//     const show = store_db.prepare(`INSERT INTO customers (name,email,age) VALUES (?,?,?)`)
//     console.log('show :>> ', show.run("Arun","arun@gmail.com",20),show.run("Arun","arun1@gmail.com",30)); 
// }catch (err) {
//   console.log("Could not save:", (err as Error).message);
// }

// 21 Delete the Kitchen category. Then show all products. What happened to Bottle?
// const delete_item = store_db.prepare(`DELETE FROM categories WHERE name = ?`).run("Kitchen")
// console.log(' :>> ', store_db.prepare(`SELECT * FROM products`).all()); bottle category id is null

// 22 Try to delete the Mouse product. What happens, and why?
// const delete_item = store_db.prepare(`DELETE FROM products WHERE name = ?`).run("Mouse")
// console.log(' :>> ', store_db.prepare(`SELECT * FROM products`).all()) failed because that product_is is mapped to orders

// 23 Delete the customer Pavi. Then show all orders. What happened to her orders?
// const delete_item = store_db.prepare(`DELETE FROM customers WHERE name = ?`).run("Pavi")
//  console.log(' :>> ', store_db.prepare(`SELECT * FROM orders`).all())

// 24 Use a JOIN to show every remaining order with the customer name and product name.
// const show = store_db.prepare(`
//     SELECT 
//     c.name AS customer_name , 
//     p.name AS product_name 
//     FROM orders o JOIN customers c 
//     ON  c.customer_id = o.customer_id 
//     JOIN products p ON
//     o.product_id = p.product_id`).all()
// console.log('show :>> ', show);

// 25 Add a phone column (text) to customers. Show the table's columns with a pragma to confirm.
// const alter = store_db.exec(`ALTER TABLE customers ADD COLUMN phone TEXT`)
// console.log(' :>> ', alter);
// console.log(store_db.pragma("table_info(customers)"));

// 26 Try adding a column country that is required and has no default. What happens, and why?
// const alter = store_db.exec(`ALTER TABLE customers ADD COLUMN country TEXT NOT NULL`)

// 27 Now add country as required with the default India. Show all customers. What did the existing customers get?
// const show = store_db.exec("ALTER TABLE customers ADD COLUMN country TEXT NOT NULL DEFAULT 'India'");
//  console.log(' :>> ', store_db.prepare(`SELECT * FROM customers`).all())

// 28 Rename the city column to home_city.
// const rename = store_db.exec(`ALTER TABLE customers RENAME COLUMN city TO home_city`)

// 29 Remove the phone column.
// store_db.exec("ALTER TABLE customers DROP COLUMN phone");

// 30 Create a table called temp_logs with any one column, insert one row, then delete the whole table. 
// Prove it's gone by selecting from it inside try/catch.
// store_db.exec("CREATE TABLE IF NOT EXISTS temp_logs (message TEXT)");
// store_db.prepare("INSERT INTO temp_logs (message) VALUES (?)").run("test");
// store_db.exec("DROP TABLE IF EXISTS temp_logs");

// try {
//   store_db.prepare("SELECT * FROM temp_logs").all();
// } catch (err) {
//   console.log("Gone:", (err as Error).message);   // no such table: temp_logs
// }

// 31 What's the difference between DELETE FROM products and DROP TABLE products?
// DELETE FROM means delete any one column values
// DROP TABLE remove column or table

// 32 You changed CREATE TABLE customers to add CHECK (age <= 100), but you can still insert age 150. 
// Why, and how do you fix it while learning?
// i think its new table

// Which is the child table and which is the parent table in each pair: customers/orders, categories/products, products/orders?
// customers/orders = paretnt : customers , child :orders
// categories/products = paretnt : categories , child :products
// products/orders = paretnt : products , child :orders

// For each of these, would you choose CASCADE, SET NULL, or no rule? Explain in one line each.
// Deleting a blog post → its comments 
// Deleting a city → the customers who live there 
// Deleting a bank account → its transactions 

// Why does UNIQUE allow two customers with a null email, but NOT NULL UNIQUE doesn't?
//  null is type \

// 
