import { food_db } from "../dataBase/foodDB.js";

food_db.pragma("foreign_keys = ON") 

food_db.exec(`CREATE TABLE IF NOT EXISTS restarunt(
    res_id INTEGER PRIMARY KEY,
    name TEXT,
    city TEXT
    )`)

food_db.exec(`CREATE TABLE IF NOT EXISTS food_order(
    order_id INTEGER PRIMARY KEY,
    customer TEXT,
    amount INTEGER,
    res_id INTEGER REFERENCES restarunt(res_id)
    )`)

// const addRestaurant = food_db.prepare("INSERT INTO restarunt (name, city) VALUES (?, ?)");
// addRestaurant.run("Saravana Bhavan", "Chennai");   // id 1
// addRestaurant.run("Domino's", "Bangalore");        // id 2
// addRestaurant.run("A2B", "Coimbatore");            // id 3
// addRestaurant.run("KFC", "Chennai");               // id 4

// const addOrder = food_db.prepare("INSERT INTO food_order (customer, res_id, amount) VALUES (?, ?, ?)");
// addOrder.run("Ravi", 1, 450);
// addOrder.run("Latha", 2, 800);
// addOrder.run("Ravi", 2, 600);
// addOrder.run("Kumar", 3, 300);
// addOrder.run("Nisha", 1, 700);
// addOrder.run("Arjun", null, 200);   // no restaurant yet

// JOIN
// const join = food_db.prepare("SELECT food_order.customer , food_order.amount , restarunt.name FROM food_order INNER JOIN restarunt ON restarunt.res_id = food_order.res_id").all()
// console.log('join :>> ', join);

// table aliases
// const table_aliase = food_db.prepare("SELECT o.customer,o.amount,r.name FROM food_order o JOIN restarunt r ON r.res_id = o.res_id").all()
// console.log(' table_aliase:>> ',table_aliase );

// LEFT JOIN
// const leftjoin = food_db.prepare("SELECT o.customer,o.amount,r.name FROM food_order o LEFT JOIN restarunt r ON r.res_id = o.res_id").all()
// console.log(' leftjoin:>> ',leftjoin );