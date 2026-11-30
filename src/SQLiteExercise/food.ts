import { food_db } from "../dataBase/foodDB.js";

// 2 In food.ts, create a table orders with: a unique id filled automatically, customer (text), 
// restaurant (text), city (text), amount (whole number), items (whole number), and rating (whole number, 1 to 5). 
// Running twice must not cause an error.
food_db.exec(`CREATE TABLE IF NOT EXISTS orders (
            order_id INTEGER PRIMARY KEY,
            customer TEXT,
            restaurant TEXT,
            city TEXT,
            amount INTEGER,
            items INTEGER,
            rating INTEGER
         )`)

// 3 Insert these orders with one prepared command, printing each new id from .run(). "No rating" means a real empty value (null).
// Ravi (Saravana Bhavan, Chennai, 450, 3 items, rating 5), Latha (Domino's, Bangalore, 800, 2 items, no rating),
//  Ravi (Domino's, Chennai, 600, 2 items, rating 4), Kumar (A2B, Coimbatore, 300, 4 items, rating 3),
//  Latha (Saravana Bhavan, Bangalore, 550, 3 items, rating 4), Nisha (A2B, Chennai, 250, 1 item, no rating), 
// Kumar (Domino's, Coimbatore, 950, 5 items, rating 2), Nisha (Saravana Bhavan, Chennai, 700, 4 items, rating 5).

// const insert = food_db.prepare("INSERT INTO orders (customer,restaurant, city,amount,items,rating) VALUES (?,?,?,?,?,?)")
// const insertData = insert.run("Ravi","Saravana Bhavan", "Chennai", 450, 3 ,  5)
// const insertData2 = insert.run("Latha","Domino's", "Bangalore", 800, 2 , null)
// const insertData3 = insert.run("Ravi","Domino's", "Chennai", 600, 2 ,  4)
// const insertData4 = insert.run("Kumar","A2B", "Coimbatore", 300, 4 ,  3)
// const insertData5 = insert.run("Latha","Saravana Bhavan", "Bangalore", 550, 3 ,  4)
// const insertData6 = insert.run("Nisha","A2B", "Chennai", 250, 1 , null)
// const insertData7 = insert.run("Kumar","Domino's", "Coimbatore", 950, 5 ,  2)
// const insertData8 = insert.run("Nisha","Saravana Bhavan", "Chennai", 700, 4 ,  5)
// console.log(insertData.lastInsertRowid)
// Insert one order for Arjun from Chennai with amount 0 and nothing else.
// 4 const add = insert.run("Arjun",null,"Chennai",0,null,null)
// console.log('add :>> ', add);

// 5 Show all orders, biggest amount first.
// const show = food_db.prepare("SELECT * FROM orders ORDER BY amount DESC").all()
// console.log('show :>> ', show);

// 6 Show Ravi's orders from Domino's or A2B.
// const show  = food_db.prepare("SELECT * FROM orders WHERE customer == ? AND (restaurant == ? OR restaurant == ?)").all("Ravi","Domino's","A2B")
// console.log('show :>> ', show);

// 7 Show orders that have no rating.
// const show = food_db.prepare("SELECT * FROM orders WHERE rating IS NULL").all()
// console.log('show :>> ', show);

//  8 Show orders with an amount from 300 to 700, including both, smallest first.
// const show = food_db.prepare("SELECT * FROM orders WHERE amount >= ? AND amount <= ? ORDER BY amount").all(300,700)
// console.log('show :>> ', show);

//  9 Show restaurants whose name contains "bhavan", in any case.
// const show = food_db.prepare("SELECT * FROM orders WHERE restaurant LIKE ?").all("%bhavan%")
// console.log('show :>> ', show);

// 10 Show only the 2nd cheapest order that actually has a restaurant, as a single object.
// const show = food_db.prepare("SELECT * FROM orders WHERE restaurant IS NOT NULL ORDER BY amount LIMIT 1 OFFSET 1").all()
// console.log('show :>> ', show);

// 11 With 3 orders per page, sorted by id, show page 3.
// const show = food_db.prepare("SELECT * FROM orders ORDER BY order_id LIMIT 3 OFFSET 6").all()
// console.log('show :>> ', show);

// 12 Arjun's order was from A2B, with 2 items and amount 200. Update all three in one query using his id.
// const show = food_db.prepare("UPDATE orders SET amount = ? , restaurant = ? ,items = ? WHERE order_id = ?").run(200,"A2B",2 , 9)
// console.log('show :>> ', show);

// 13 All Domino's orders get a 50 discount. Print how many changed.
// const show = food_db.prepare("UPDATE orders SET amount = amount - ? WHERE restaurant = ?").run(50,"Domino's")
// console.log('show.changes :>> ', show.changes);

// 14 Delete orders with amount below 300, then print all orders to confirm.
// const show =  food_db.prepare("DELETE FROM orders WHERE amount < 300").run()
// const showData = food_db.prepare("SELECT * FROM orders").all()
// console.log('show :>> ', showData);

// 15 Total number of orders, as a single object like { total: 7 }.
// const show = food_db.prepare("SELECT COUNT(*) AS total FROM orders").get()
// console.log('show :>> ', show);

// 16 Average rating of all orders, rounded to 1 decimal, and also how many orders have a rating, in one query.
// const show = food_db.prepare("SELECT ROUND(AVG(rating), 1) AS avg_rating, COUNT(rating) AS rated_orders FROM orders").get()
// console.log('show :>> ', show);

// 17 Total amount spent by each customer, highest spender first.
// const show = food_db.prepare("SELECT customer, SUM(amount) AS total_amount FROM orders GROUP BY customer ORDER BY total_amount DESC").all()
// console.log('show :>> ', show);

// 18 Number of orders per restaurant, only restaurants with at least 2 orders.
// const show = food_db.prepare("SELECT restaurant, COUNT(*) AS total_orders FROM orders GROUP BY restaurant HAVING COUNT(*) >= 2").all()
// console.log('show :>> ', show);

// 19 Average amount per city, counting only orders with 2 or more items, only cities where that average is above 500.
// const show = food_db.prepare("SELECT city, AVG(amount) AS avg_amount FROM orders WHERE items >= ? GROUP BY city HAVING AVG(amount) > ?").all(2,500)
// console.log('show :>> ', show);

// 20 The restaurant with the best average rating, as a single object.
// const show = food_db.prepare("SELECT restaurant, AVG(rating) AS avg_rating FROM orders GROUP BY restaurant ORDER BY avg_rating DESC LIMIT 1").get()
// console.log('show :>> ', show);

// 21 thisk first 
// "UPDATE orders SET amount = ? AND items = ? WHERE id = ?" instead of AND put , 
// "SELECT customer, restaurant, SUM(amount) FROM orders GROUP BY customer" 
// "SELECT * FROM orders WHERE rating = ?"   // run with .all(null) use IS NULL
// db.prepare("SELECT * FROM orders WHERE city = ? AND amount > ?").all(500, "Chennai"); order chnage first pass city then amount



