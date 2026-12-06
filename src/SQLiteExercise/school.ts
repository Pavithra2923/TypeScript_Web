import { school_db } from "../dataBase/schoolDB.js";

// 2 table create 
// teachers: teacher_id (auto id), name, subject, city
// students: student_id (auto id), name, age, marks, fee, join_year, teacher_id (points to teachers)

school_db.exec(`CREATE TABLE IF NOT EXISTS teachers (
    teacher_id INTEGER PRIMARY KEY,
    name TEXT,
    subject TEXT,
    city TEXT
    )`)

school_db.exec(`CREATE TABLE IF NOT EXISTS students (
    student_id INTEGER PRIMARY KEY,
    name TEXT,
    age INTEGER,
    marks INTEGER,
    fee INTEGER,
    join_year INTEGER,
    teacher_id INTEGER REFERENCES teachers(teacher_id)
    )`)

// INsert data 
// const insert = school_db.prepare("INSERT INTO teachers (name,subject,city) VALUES (?,?,?)")
// insert.run("Ramesh","Maths","Chennai")
// insert.run("Lakshmi","Science","Madurai")
// insert.run("Vikram","English","Chennai")
// insert.run("Sangeetha","Maths","Coimbatore")
// insert.run("Prabhu","Tamil","Madurai")
// console.log('insert :>> ', insert);


// insert student data 
// const insert = school_db.prepare(`INSERT INTO students (name,age,marks,fee,join_year,teacher_id) VALUES (?,?,?,?,?,?)`)
// insert.run('Anu', 15, 88, 12000, 2023, 1),
// insert.run('Balaji', 16, 72, 10000, 2022, 1),
// insert.run('Charu', 15, 95, 15000, 2024, 2),
// insert.run('Deva', 17, 54, 9000, 2022, 3),
// insert.run('Elango', 16, 67, 11000, 2023, 3),
// insert.run('Fathima', 15, 81, 12000, 2024, 4),
// insert.run('Gowtham', 17, 45, 8000, 2021, 2),
// insert.run('Harini', 16, 90, 14000, 2023, 1),
// insert.run('Ilakkiya', 15, null, 9500, 2024, null);
// console.log('insert :>> ', insert);

// const show = school_db.prepare(`SELECT * FROM students`).all()
// console.log('show :>> ', show);

// 1 Show students who scored more than 80, highest marks first.
// const show = school_db.prepare(`SELECT * FROM students WHERE marks > ? ORDER BY marks DESC`).all(80)
// console.log('show :>> ', show);


// "SELECT * FROM members WHERE age BETWEEN ? AND ? AND fee > ?"   // .all(25, 35, 2000)
// "SELECT * FROM members WHERE age NOT BETWEEN ? AND ?"   // .all(25, 35) → younger than 25 or older than 35


// 2 Show students who scored from 60 to 90, including both. Use BETWEEN
// const show = school_db.prepare(`SELECT * FROM students WHERE marks BETWEEN ? AND ?`).all(60,90)
// console.log('show :>> ', show);

// 3 Show students who did not score from 60 to 90.
// const show = school_db.prepare(`SELECT * FROM students WHERE marks NOT BETWEEN ? AND ? `).all(60,90)
// console.log('show :>> ', show);

// 4 Show students aged 15 who pay less than 12000.
// const show = school_db.prepare(`SELECT * FROM students WHERE age == ? AND fee < ?`).all(15,12000)
// console.log('show :>> ', show);

// 5 Show students who joined in 2022 or 2023 and scored above 70. (Careful!)
// const show = school_db.prepare(`SELECT * FROM students WHERE (join_year  == ? OR join_year == ? ) AND marks > ?`).all(2022,2023,70)
// console.log('show :>> ', show);

// 6 Show students whose name starts with "A" or ends with "i".
// const show = school_db.prepare(`SELECT * FROM students WHERE (name LIKE ? OR name LIKE ?)`).all("A%","%i")
// console.log('show :>> ', show);

// 7 Show students who have no marks yet.
// const show = school_db.prepare(`SELECT * FROM students WHERE marks IS NULL`).all()
// console.log('show :>> ', show);

// 8 Show the student with the lowest marks, as a single object. Students without marks don't count.
// const show = school_db.prepare(`SELECT * FROM students WHERE marks IS NOT NULL ORDER BY marks LIMIT 1`).get()
// console.log('show :>> ', show);

// 9 Show only the 3rd highest scorer, as a single object.
// const show = school_db.prepare(`SELECT * FROM students ORDER BY marks DESC LIMIT 1 OFFSET 2`).get()
// console.log('show :>> ', show);

// 10 With 3 students per page, sorted by name, show page 3.
// const show = school_db.prepare(`SELECT * FROM students ORDER BY name LIMIT 3 OFFSET 6`).all()
// console.log('show :>> ', show);
// OFFSET = (3 - 1) * PageSize

// 11 Show the name and fee of the 2 cheapest students who joined after 2022.
// const show  = school_db.prepare(`SELECT name, fee FROM students WHERE join_year > ? ORDER BY fee LIMIT 2 `).all(2022)
// console.log('show :>> ', show);

// 12 Show students aged 16 or 17 whose fee is from 9000 to 11000, including both, youngest first.
// const show = school_db.prepare(`SELECT * FROM students WHERE (age == ? OR age == ?) AND fee BETWEEN ? AND ? ORDER BY age `).all(16,17,9000,11000)
// console.log('show :>> ', show);

// 13 Show each join year and how many students joined that year.
// const show =  school_db.prepare(`SELECT join_year, COUNT(*) AS total FROM students GROUP BY join_year`).all()
// console.log('show :>> ', show);

// 14 Show each age and the average marks, rounded to 1 decimal.
// const show = school_db.prepare(`SELECT age, ROUND(AVG(marks)) FROM students GROUP BY age`).all()
// console.log('show :>> ', show);

// 15 Show each join year and the total fee, highest total first.
// const show = school_db.prepare(`SELECT join_year, SUM(fee) AS total_fee FROM students GROUP BY join_year ORDER BY total_fee DESC`).all()
// console.log('show :>> ', show);

// 16 Show each age and how many students have that age, only ages with more than 2 students
// const show = school_db.prepare(`SELECT age , COUNT(age) AS age_group FROM students GROUP BY age HAVING age_group > ?`).all(2)
// console.log('show :>> ', show);

// 17 Show each join year and the average marks, only years where the average is above 75.
// const show = school_db.prepare(`SELECT join_year , AVG(marks) AS avg_mark FROM students GROUP BY join_year HAVING avg_mark > ?`).all(75)
// console.log('show :>> ', show);

// 18 Show each join year and how many students joined, counting only students who pay 10000 or more.
// const show = school_db.prepare(`SELECT join_year, COUNT(*) AS students FROM students WHERE fee >= ? GROUP BY join_year`).all(10000)
// console.log('show :>> ', show);

// 19 Show each age and the highest marks, counting only students who joined after 2021, and only ages where the highest marks is above 85.
// const show = school_db.prepare(`SELECT age, MAX(marks) AS highest_marks FROM students WHERE join_year > ? GROUP BY age HAVING MAX(marks) > ?`).all(2021,85)
// console.log('show :>> ', show);

// 20 Show the join year with the most students, as a single object.
// const show = school_db.prepare(`SELECT join_year,COUNT(*) AS count FROM students GROUP BY join_year ORDER BY count DESC LIMIT 1`).get()
// console.log('show :>> ', show);

// 21 Show each join year with COUNT(*) and COUNT(marks) side by side. Which year shows different numbers, and why?
// const show = school_db.prepare(`SELECT join_year, COUNT(*) AS students , COUNT(marks) FROM students GROUP BY join_year`).all()
// console.log('show :>> ', show); 2024 shows diff 

// 22 Show each age and the average marks. Does Ilakkiya's missing marks change the average for age 15? Explain.
// const show = school_db.prepare(`SELECT age,AVG(marks) AS avg_mark FROM students GROUP BY age`).all()
// console.log('show :>> ', show);

// 23 Show each student's name with their teacher's name. Only students who have a teacher. (The two name columns must both show.)
// const show  = school_db.prepare(`SELECT s.name AS student_name , t.name AS teacher_name FROM students s JOIN teachers t 
//     ON s.teacher_id = t.teacher_id`).all()
// console.log('show :>> ', show);

// 24 Show all students with their teacher's name, including students with no teacher.
// const show = school_db.prepare(`SELECT s.name AS student_name , t.name AS teacher_name FROM students s LEFT JOIN teachers t 
//     ON t.teacher_id = s.teacher_id`).all()
// console.log('show :>> ', show);

// 25 Show all teachers with their students' names, including teachers with no students.
// const show = school_db.prepare(`SELECT t.name AS teacher_name, s.name AS student_name FROM teachers t LEFT JOIN students s ON t.teacher_id = s.teacher_id`).all()
// console.log('show :>> ', show);

// 26 Show only teachers who have no students.
// const show = school_db.prepare(`SELECT t.name FROM teachers t LEFT JOIN students s ON t.teacher_id = s.teacher_id 
//     GROUP BY t.name HAVING s.teacher_id IS NULL`).all()
// console.log('show :>> ', show);

// 27 Show only students who have no teacher.
// const show = school_db.prepare(`SELECT t.name FROM teachers t LEFT JOIN students s ON t.teacher_id = s.teacher_id WHERE s.student_id IS NULL`).all()
// console.log('show :>> ', show);

// 28 Show students taught by a Maths teacher, with their marks and teacher name, highest marks first.
// const show = school_db.prepare(`SELECT s.name AS student_name , s.marks,t.name AS teacher_name FROM students s 
// JOIN teachers t ON t.teacher_id = s.teacher_id WHERE t.subject == ? GROUP BY s.name`).all("Maths")
// console.log('show :>> ', show);

// 29 Show students whose teacher is in Chennai and who scored above 70.
// const show = school_db.prepare(`SELECT * FROM students s JOIN teachers t ON t.teacher_id = s.teacher_id WHERE t.city == ? AND s.marks > ? GROUP BY t.name`).all("Chennai",70)
// console.log('show :>> ', show);

// 30 Show the highest scoring student with their teacher's name and subject, as a single object.
// const show = school_db.prepare(`SELECT s.name AS student_name , t.name AS teacher_name , t.subject ,s.marks FROM students s JOIN teachers t
//     ON t.teacher_id = s.teacher_id ORDER BY s.marks DESC LIMIT 1`).get()
//     console.log('show :>> ', show);

// 31 Show each teacher's name and how many students they have. Teachers with no students should not appear.
// const show = school_db.prepare(`SELECT t.name AS teacher_name ,COUNT(s.student_id) AS total_students FROM teachers t JOIN 
//     students  s ON t.teacher_id = s.teacher_id GROUP BY t.name `).all()
// console.log('show :>> ', show);

// 32 Show every teacher and how many students they have, including teachers with 0.
// const show = school_db.prepare(`SELECT t.name AS teacher_name , COUNT(s.student_id) AS total_students FROM teachers t LEFT JOIN 
//    students s ON  s.teacher_id = t.teacher_id GROUP BY teacher_name `).all()
// console.log('show :>> ', show);

// 33 Show each subject and the average marks of its students, rounded to 2 decimals, highest first.
// const show = school_db.prepare(`SELECT t.subject, ROUND(AVG(s.marks)) AS avg_mark FROM teachers t JOIN students s 
//     ON s.teacher_id = t.teacher_id GROUP BY t.subject ORDER BY avg_mark DESC`).all()
// console.log('show :>> ', show);

// 34 Show each teacher city and the total fee collected, only cities where the total is above 30000.
// const show = school_db.prepare(`SELECT t.city, SUM(s.fee) AS total_fee FROM teachers t JOIN students s 
//     ON t.teacher_id = s.teacher_id GROUP BY t.city HAVING total_fee > ?`).all(30000)
// console.log('show :>> ', show);

// 35 Show each teacher and the average marks of their students, counting only students who joined in 2023 or later,
//  and only teachers whose average is above 80.
// const show = school_db.prepare(`SELECT t.name AS teacher_name , AVG(s.marks) AS avg_marks FROM teachers t JOIN students s
//     ON t.teacher_id = s.teacher_id GROUP BY t.name  HAVING s.join_year <= ? AND avg_marks > ?`).all(2023,80)
//     console.log('show :>> ', show);

// 36 Show the teacher whose students pay the highest total fee, as a single object.
// const show = school_db.prepare(`SELECT t.name AS teacher_name FROM teachers t JOIN students s ON t.teacher_id = s.teacher_id
//     GROUP BY t.name ORDER BY SUM(s.fee) DESC LIMIT 1`).get()
//     console.log('show :>> ', show);

// 37 For each teacher, show their top scoring student's name and marks.
// const show = school_db.prepare(`SELECT t.name AS teacher_name , s.name AS student_name , s.marks AS marks FROM teachers t 
//     JOIN students s ON s.teacher_id = t.teacher_id GROUP BY t.name ORDER BY s.marks DESC`).all()
//     console.log('show :>> ', show);

// 38 Show every subject and how many students it has, including subjects with 0 students.
// const show = school_db.prepare(`SELECT t.subject , COUNT(s.student_id) AS total_students FROM teachers t LEFT JOIN 
//     students s ON s.teacher_id = t.teacher_id GROUP BY t.subject `).all()
// console.log('show :>> ', show);
