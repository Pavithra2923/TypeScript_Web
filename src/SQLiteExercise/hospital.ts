import { hspl_db } from "../dataBase/hospitalDB.js";

hspl_db.exec(`CREATE TABLE IF NOT EXISTS doctors (
    doctor_id INTEGER PRIMARY KEY,
    name TEXT,
    city TEXT,
    specialty TEXT
    )`)

hspl_db.exec(`CREATE TABLE IF NOT EXISTS patients (
    patient_id INTEGER PRIMARY KEY,
    name TEXT,
    age INTEGER,
    bill INTEGER,
    visit_year INTEGER,
    doctor_id INTEGER REFERENCES doctors(doctor_id)
    )`)

// const addDoctor = hspl_db.prepare("INSERT INTO doctors (name, specialty, city) VALUES (?, ?, ?)");
// addDoctor.run("Dr. Kumar", "Cardiology", "Chennai");   
// addDoctor.run("Dr. Meena", "Ortho", "Madurai");          
// addDoctor.run("Dr. Arvind", "Cardiology", "Coimbatore");  
// addDoctor.run("Dr. Shalini", "Skin", "Chennai"); 

// const addPatient = hspl_db.prepare("INSERT INTO patients (name, age, bill, visit_year, doctor_id) VALUES (?, ?, ?, ?, ?)");
// addPatient.run("Ravi", 60, 5000, 2023, 1);
// addPatient.run("Sita", 45, 3000, 2024, 1);
// addPatient.run("Mohan", 70, 8000, 2023, 2);
// addPatient.run("Priya", 30, 2000, 2024, 2);
// addPatient.run("Karan", 55, 6000, 2024, 3);
// addPatient.run("Leela", 65, 4000, 2023, 1);
// addPatient.run("Nithin", 25, 1500, 2024, null);          

// const show = hspl_db.prepare(`SELECT * FROM patients`).all()
// console.log('show :>> ', show);

// 1 Show patients of Cardiology doctors, with their bill and doctor name.
// const show = hspl_db.prepare(`SELECT p.name AS patient_name , p.bill , d.name AS doctor_name FROM patients p JOIN 
//     doctors d ON p.doctor_id = d.doctor_id WHERE d.specialty == ?`).all("Cardiology")
// console.log('show :>> ', show);

// 2 Show how many patients each specialty has.
// const show = hspl_db.prepare(`SELECT d.specialty , COUNT(p.patient_id) AS count FROM doctors d   LEFT JOIN patients p ON d.doctor_id = p.doctor_id GROUP BY d.specialty`).all()
// console.log('show :>> ', show);

// 3 Show patients aged above 50, with their doctor's city, highest bill first.
// const show = hspl_db.prepare(`SELECT p.name AS patient_name, p.bill, d.city FROM patients p JOIN doctors d ON d.doctor_id = p.doctor_id WHERE p.age > ? ORDER BY p.bill DESC` ).all(50)
// console.log('show :>> ', show);

// 4 Show the total bill for each doctor's city.
// const show  = hspl_db.prepare(`SELECT d.city, SUM(p.bill) AS total_bill FROM patients p JOIN doctors d ON p.doctor_id = d.doctor_id GROUP BY d.city`).all()
// console.log('show :>> ', show);

// 5 Show patients who visited in 2023, with their doctor's name and specialty.
// const show = hspl_db.prepare(`SELECT p.name AS patient_name , d.name AS doctor_name , d.specialty FROM patients p JOIN 
//     doctors d ON d.doctor_id = p.doctor_id WHERE p.visit_year == ?`).all(2023)
// console.log('show :>> ', show);

// 6 Show the average patient age for each doctor.
// const show = hspl_db.prepare(`SELECT AVG(p.age) AS avg_age, d.name AS doctor_name FROM patients p JOIN doctors d ON p.doctor_id = d.doctor_id GROUP BY d.name`).all()
// console.log('show :>> ', show);

// 7 For each visit year, show how many patients came, counting only bills of 3000 or more, and only years with more than 1 such patient.
// const show = hspl_db.prepare(`SELECT p.visit_year, COUNT(p.patient_id) AS total_patients FROM patients p WHERE p.bill >= ? GROUP BY p.visit_year HAVING total_patients > ? `).all(3000,1)
// console.log('show :>> ', show);

// 8 For each doctor, show the average bill, counting only patients aged below 65, and only doctors whose average is above 3500.
// const show = hspl_db.prepare(`SELECT d.name AS doctor_name, AVG(p.bill) AS avg_bill FROM doctors d LEFT JOIN patients p 
//     ON p.doctor_id = d.doctor_id WHERE p.age < ?  GROUP BY doctor_name HAVING avg_bill > ?`).all(65,3500)
// console.log('show :>> ', show);

// 9 For each specialty, show the total bill, counting only visits in 2024, and only specialties whose total is above 5000.
// const show = hspl_db.prepare(`SELECT d.specialty, SUM(p.bill) AS total_bill FROM doctors d LEFT JOIN patients p 
//     ON p.doctor_id = d.doctor_id WHERE p.visit_year == ? GROUP BY d.specialty HAVING total_bill > ?`).all(2024,5000)
// console.log('show :>> ', show);

// 10 For each doctor's city, show the highest bill, counting only patients aged 40 or more, 
// and only cities where the highest bill is above 6000.
// const show = hspl_db.prepare(`SELECT d.city,MAX(p.bill) AS highest_bill FROM doctors d LEFT JOIN patients p ON 
//     p.doctor_id = d.doctor_id WHERE p.age >= ? GROUP BY d.city HAVING highest_bill > ?`).all(40,6000)
// console.log('show :>> ', show);

// 11 For each visit year, show the average age, counting only patients who have a doctor, and only years where the average age is above 50.
// const show = hspl_db.prepare(`SELECT p.visit_year,AVG(p.age) AS avg_age FROM patients p JOIN doctors d ON 
//     p.doctor_id = d.doctor_id GROUP BY p.visit_year HAVING avg_age > ?`).all(50)
// console.log('show :>> ', show);

// 12 For each doctor, show the patient with the highest bill.
// const show12 = hspl_db.prepare(`
//   SELECT d.name AS doctor_name, p.name AS patient_name, MAX(p.bill) AS highest_bill
//   FROM doctors d
//   JOIN patients p ON p.doctor_id = d.doctor_id
//   GROUP BY d.name
// `).all();
// console.log('show12 :>> ', show12);

// 13 For each visit year, show the oldest patient.
// const show13 = hspl_db.prepare(`
//   SELECT visit_year, name AS patient_name, MAX(age) AS oldest_age
//   FROM patients
//   GROUP BY visit_year
// `).all();
// console.log('show13 :>> ', show13);

// 14 For each specialty, show the youngest patient and their age.
// const show14 = hspl_db.prepare(`
// //   SELECT d.specialty, p.name AS patient_name, MIN(p.age) AS youngest_age
// //   FROM doctors d
// //   JOIN patients p ON p.doctor_id = d.doctor_id
// //   GROUP BY d.specialty
// // `).all();
// console.log('show14 :>> ', show14);

// 15 For each doctor's city, show the patient with the lowest bill.
// const show15 = hspl_db.prepare(`
//   SELECT d.city, p.name AS patient_name, MIN(p.bill) AS lowest_bill
//   FROM doctors d
//   JOIN patients p ON p.doctor_id = d.doctor_id
//   GROUP BY d.city
// `).all();
// console.log('show15 :>> ', show15);

// 16 Show doctors with no patients, with their specialty.
// const show = hspl_db.prepare(`SELECT d.name AS doctor_name , d.specialty  FROM doctors d LEFT JOIN patients p
//      ON p.doctor_id = d.doctor_id WHERE p.patient_id IS NULL `).all()
// console.log('show :>> ', show);

// 17 Show patients with no doctor, with their age and bill.
// const show = hspl_db.prepare(`SELECT p.name AS patient_name ,p.age,p.bill FROM patients p LEFT JOIN doctors d 
//     ON p.doctor_id = d.doctor_id WHERE d.doctor_id IS NULL`).all()
// console.log('show :>> ', show);

// 18 Show every doctor and their patients' names, including doctors with no patients.
// const show = hspl_db.prepare(`SELECT p.name AS patient_name , d.name AS doctor_name FROM doctors d  LEFT JOIN patients p 
//     ON p.doctor_id = d.doctor_id GROUP BY doctor_name`).all()
// console.log('show :>> ', show);

// 19 Show every doctor and the total bill of their patients, including doctors with no patients. What does Dr. Shalini show, and why?
// const show = hspl_db.prepare(`SELECT d.name AS doctor_name, SUM(p.bill) AS total_bill FROM doctors d LEFT JOIN patients p ON p.doctor_id = 
//     d.doctor_id GROUP BY d.name`).all()
// console.log('show :>> ', show); shalini shows null values as total bill because i use left join

// 20 Show every specialty and how many patients it has, including specialties with 0.
// const showw = hspl_db.prepare(`SELECT d.specialty , COUNT(p.patient_id) FROM doctors d LEFT JOIN patients p ON 
//     p.doctor_id = d.doctor_id GROUP BY d.specialty `).all()
// console.log('showw :>> ', showw);

// 21 Show every doctor's city and how many patients it has, including cities with 0. Does any city show 0? Explain.
// const show = hspl_db.prepare(`SELECT d.city AS doctor_city, COUNT(p.patient_id) FROM doctors d LEFT JOIN patients p ON 
//     p.doctor_id = d.doctor_id GROUP BY d.city`).all()
// console.log('show :>> ', show);

// 22 Show the 3 youngest patients.
// const show = hspl_db.prepare(`SELECT * FROM patients ORDER BY age LIMIT 3 `).all()
// console.log('show :>> ', show);

// 23 Show only the 3rd youngest patient, as a single object.
// const show = hspl_db.prepare(`SELECT * FROM patients ORDER BY age LIMIT 3 OFFSET 2`).get()
// console.log('show :>> ', show);

// 24 With 2 patients per page, sorted by bill highest first, show page 3.
// const show = hspl_db.prepare(`SELECT * FROM patients ORDER BY bill DESC LIMIT 2 OFFSET 6`).all()
// console.log('show :>> ', show);

// 25 Show only the 2nd oldest patient who has a doctor, with that doctor's name, as a single object.
// const show = hspl_db.prepare(`SELECT p.name AS patient_name , d.name AS doctor_name  FROM patients p JOIN doctors d ON
//     p.doctor_id = d.doctor_id  ORDER BY age DESC LIMIT 2 OFFSET 1 `).get()
// console.log('show :>> ', show);