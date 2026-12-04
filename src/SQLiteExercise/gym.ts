import { gym_db } from "../dataBase/gymDb.js";

// 2 In gym.ts, create two tables. Running the file twice must not cause an error.
// trainers: trainer_id (unique id, filled automatically), name (text), city (text), specialty (text)
gym_db.exec(`CREATE TABLE IF NOT EXISTS trainers (
    trainer_id INTEGER PRIMARY KEY,
    name TEXT,
    city TEXT,
    specialty TEXT)`)

// members: member_id (unique id, filled automatically), name (text), age (whole number), fee (whole number), 
// join_year (whole number), trainer_id (points to trainers)
gym_db.exec(`CREATE TABLE IF NOT EXISTS members (
    member_id INTEGER PRIMARY KEY,
    name TEXT,
    age INTEGER,
    fee INTEGER,
    join_year INTEGER,
    trainer_id INTEGER REFERENCES trainers(trainer_id)
    )`)

// 3 Insert these trainers with one prepared command, and print each new id: Ravi (Chennai, Yoga), 
// Kavya (Bangalore, Cardio), Suresh (Chennai, Strength), Anita (Hyderabad, Yoga), Manoj (Bangalore, Zumba).
// const insert = gym_db.prepare("INSERT INTO trainers (name,city,specialty) VALUES (?,?,?)")
// console.log('insert1 :>> ', insert.run("Ravi","Chennai","Yoga").lastInsertRowid);1
// console.log('insert :>> ', insert.run("Kavya","Bangalore","Cardio").lastInsertRowid);2
// console.log('insert :>> ', insert.run("Suresh","Chennai","Strength").lastInsertRowid);3
// console.log('insert :>> ', insert.run("Anita","Hyderabad","Yoga").lastInsertRowid);4
// console.log('insert :>> ', insert.run("Manoj","Bangalore","Zumba").lastInsertRowid);5

// 4 Insert these members with one prepared command, and print each new id:
const insert = gym_db.prepare("INSERT INTO members (name,age,fee,join_year,trainer_id) VALUES (?,?,?,?,?)")
// console.log('insert1 :>> ', insert.run("Arun",25, 1500, 2022,1).lastInsertRowid);
// console.log('insert :>> ', insert.run("Bala",32, 2000, 2023,1).lastInsertRowid);
// console.log('insert :>> ', insert.run("Chitra",28, 1800, 2021,2).lastInsertRowid);
// console.log('insert :>> ', insert.run("Dinesh",40, 2500, 2024,3).lastInsertRowid);
// console.log('insert :>> ', insert.run("Ezhil",22, 1200, 2023,3).lastInsertRowid);
// console.log('insert :>> ', insert.run("Farah",35, 2200, 2022,4).lastInsertRowid);
// console.log('insert :>> ', insert.run("Ganesh",29, 1600, 2024,2).lastInsertRowid);
// console.log('insert :>> ', insert.run("Hema",45, 3000, 2023,3).lastInsertRowid);

// 5 Insert Isha (26, 1000, 2025) with no trainer.
// console.log('insert isha :>> ', insert.run("Isha",26, 100, 2025,null).lastInsertRowid );

// 6 Try inserting a member with trainer_id 20. Write down what happens and why, then remove that line.
// console.log('insert isha :>> ', insert.run("Pavi",26, 100, 2025,20).lastInsertRowid ); SqliteError: FOREIGN KEY constraint failed

// 7 Show all members, oldest first.
// const show = gym_db.prepare("SELECT * FROM members ORDER BY join_year").all()
// console.log('show :>> ', show);

// 8 Show only the name and fee of the member with the lowest fee, as a single object.
// const show = gym_db.prepare(`SELECT name , fee FROM members ORDER BY fee LIMIT 1`).get()
// console.log('show :>> ', show);

// 9 Show members who joined after 2022 and pay less than 2500.
// const show = gym_db.prepare(`SELECT * FROM members WHERE join_year > ? AND fee < ?`).all(2022,2500)
// console.log('show :>> ', show);

// 10 Show members aged 25 to 35, including both, highest fee first.
// const show = gym_db.prepare(`SELECT * FROM members WHERE age > ? AND age < ? ORDER BY age DESC`).all(25,35)
// console.log('show :>> ', show);

// 11 Show members whose name ends with "a".
// const show = gym_db.prepare(`SELECT * FROM members WHERE name LIKE ?`).all("%a")
// console.log('show :>> ', show);

// 12 Show members who have no trainer.
// const show = gym_db.prepare(`SELECT * FROM members WHERE trainer_id IS NULL`).all()
// console.log('show :>> ', show);

// 13 Show members who joined in 2023 and pay either less than 1500 or more than 2500.
// const show = gym_db.prepare(`SELECT * FROM members WHERE join_year == ? AND (fee < ? OR fee > ?)`).all(2023,1500,2500)
// console.log('show :>> ', show);

// 14 With 4 members per page, sorted by name, show page 2.
// const show = gym_db.prepare(`SELECT * FROM members ORDER BY name LIMIT 4 OFFSET 4`).all()
// console.log('show :>> ', show);

// 15 Show only the 2nd highest paying member, as a single object.
// const show = gym_db.prepare(`SELECT * FROM members ORDER BY fee DESC LIMIT 1 OFFSET 1`).all()
// console.log('show :>> ', show);

// 16 Find Isha's id with a query, then set her trainer to Manoj and her fee to 1400, in one update.
// const find = gym_db.prepare(`SELECT member_id FROM members WHERE name = ? `).get("Isha") 9
// const find = gym_db.prepare(`SELECT trainer_id FROM trainers WHERE name = ? `).get("Manoj") 5
// const set = gym_db.prepare(`UPDATE members SET trainer_id = ? , fee = ? WHERE member_id = ?`).run(5,1400,9)
// console.log('set. :>> ', set.lastInsertRowid);

// 17 Every member who joined before 2023 gets a fee increase of 100. Print how many rows changed.
// const show = gym_db.prepare(`UPDATE members SET fee = fee + ? WHERE  join_year < ? `).run(100,2023)
// console.log('show :>> ', show.changes);

// 18 Delete members who joined before 2022. Print how many were deleted, then show all members.
// const show = gym_db.prepare(`DELETE FROM members WHERE join_year < ?`).run(2022)
// console.log('show :>> ', show.changes);
// const showData = gym_db.prepare(`SELECT * FROM members`).all()
// console.log('showData :>> ', showData);

// 19 How many members are there? The result should look like { total: 8 }.
// const show = gym_db.prepare(`SELECT COUNT(*) AS total FROM members `).get()
// console.log('show :>> ', show);

// 20 Show the total fee, the average fee rounded to 2 decimals, the youngest age and the oldest age, in one query.
// const show = gym_db.prepare(`SELECT SUM(fee) AS total_fee, ROUND(AVG(fee),2) AS avg_fee , MAX(age) AS oldest_age , MIN(age) AS youngest_age FROM members`).get()
// console.log('show :>> ', show);

// 21 Show each join year and how many members joined that year.
// const show = gym_db.prepare(`SELECT join_year, COUNT(member_id) AS members FROM members GROUP BY join_year`).all()
// console.log('show :>> ', show);

// 22 Show each join year and the average fee, only years where the average is above 1800.
// const show = gym_db.prepare(`SELECT join_year , ROUND(AVG(fee), 2)  AS avg_fee FROM members  GROUP BY join_year HAVING AVG(fee) > ?`).all(1800)
// console.log('show :>> ', show);

// 23 Show each join year and how many members joined, counting only members aged 30 or more, and only years with at least 1 such member.
// const show = gym_db.prepare(`SELECT join_year, COUNT(*) AS total FROM members WHERE age >= ? GROUP BY join_year HAVING COUNT(*) >= ?`).all(30)
// console.log('show :>> ', show);

// 24 Show each member's name with their trainer's name. Only members who have a trainer.
// const show =  gym_db.prepare(`SELECT m.name AS member, t.name AS trainer FROM members m JOIN trainers t ON m.trainer_id = t.trainer_id`).all()
// console.log('show :>> ', show);

// 25 Show all members with their trainer's name, including members with no trainer.
// const show = gym_db.prepare(`SELECT m.name , t.name  FROM members m LEFT JOIN trainers t ON m.trainer_id = t.trainer_id`).all()
// console.log('show :>> ', show);

// 26 Show all trainers with their members' names, including trainers with no members.
// const showw = gym_db.prepare(`SELECT t.name, m.name FROM trainers t LEFT JOIN members m ON t.trainer_id = m.trainer_id WHERE m.trainer_id`).all()
// console.log('showw :>> ', showw);

// 27 Show only trainers who have no members.
// const show = gym_db.prepare(`SELECT t.name FROM trainers t LEFT JOIN members m ON t.trainer_id = m.trainer_id WHERE m.trainer_id IS NULL`).all()
// console.log('show :>> ', show);

// 28 Show the name, fee and trainer name of members trained by someone in Chennai, highest fee first.
// const show = gym_db.prepare(`SELECT m.name,m.fee,t.name FROM members m JOIN trainers t ON m.trainer_id = t.trainer_id WHERE t.city == ? ORDER BY fee DESC`).all("Chennai")
// console.log('show :>> ', show);

// 29 Show each trainer's name and how many members they have. Trainers with no members should not appear.
// const show = gym_db.prepare(`SELECT t.name , COUNT(m.member_id) AS total_members FROM trainers t JOIN members m ON m.trainer_id = t.trainer_id GROUP BY t.name`).all()
// console.log('show :>> ', show);

// 30 Show every trainer and how many members they have, including trainers with 0 members.
// const show = gym_db.prepare(`SELECT t.name , COUNT(m.member_id) AS total_mem FROM trainers t LEFT JOIN members m ON m.trainer_id = t.trainer_id GROUP BY t.name`).all()
// console.log('show :>> ', show);

// 31 Show each specialty and the total fee collected, only specialties where the total is above 3000.
// const show = gym_db.prepare(`SELECT t.specialty, SUM(m.fee) AS total_fee FROM trainers t JOIN members m ON m.trainer_id = t.trainer_id GROUP BY t.specialty HAVING total_fee > ?`).all(3000)
// console.log('show :>> ', show);

// 32 Show the trainer whose members have the highest average fee, as a single object.
// const show = gym_db.prepare(`SELECT t.name, AVG(m.fee) AS avg_fee FROM trainers t JOIN members m ON t.trainer_id = m.trainer_id GROUP BY t.name ORDER BY avg_fee DESC`).get()
// console.log('show :>> ', show);

// 33 For each trainer, show their oldest member's name and age.
// const show = gym_db.prepare(`SELECT t.name,m.name,m.age ,MAX(m.age) AS oldert_age FROM trainers t JOIN members m ON t.trainer_id = m.trainer_id GROUP BY t.name ORDER BY oldert_age DESC`).all()
// console.log('show :>> ', show);

// 34 Try deleting Suresh from trainers. Write down what happens and why.
// const show = gym_db.prepare(`DELETE FROM trainers WHERE name = ?`).run("Suresh")
// console.log('show :>> ', show); 
// SqliteError: FOREIGN KEY constraint failed

// 35 Move all of Suresh's members to Ravi in one update. Then try Task 34 again. What happens now?
// const show = gym_db.prepare(`SELECT trainer_id FROM trainers WHERE name =?`).all("Ravi") Suresh 3 , Ravi 1
// const show = gym_db.prepare(`UPDATE members SET trainer_id = ? WHERE trainer_id = ?`).run(1,3)
// console.log('show :>> ', show); now it was dleted becaus eone trainer is allocate for suresh

// 36 

// "SELECT m.name, t.name FROM members m JOIN trainers t" - ON and assign is missinh
// "SELECT name, COUNT(*) FROM members GROUP BY join_year" - no error 
// "UPDATE members SET fee = ? AND age = ? WHERE member_id = ?" - no err
// "SELECT * FROM members WHERE trainer_id = NULL" - use IS NULL  
// "SELECT t.name, COUNT(*) FROM trainers t LEFT JOIN members m ON t.trainer_id = m.trainer_id GROUP BY t.name" no error
// "SELECT join_year, COUNT(*) FROM members WHERE COUNT(*) > 1 GROUP BY join_year" no error 