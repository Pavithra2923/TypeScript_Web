import { office2_db } from "../dataBase/office2DB.js";

office2_db.pragma("foreign_keys = ON")

// 2 In office2.ts, create two tables. 
// First, departments: a unique id filled automatically (dept_id), dept_name (text), and location (text). 
// Second, employees: a unique id filled automatically (emp_id), name (text), salary (whole number), and dept_id (whole number) that points to the departments table. 
// Running twice must not cause an error.

office2_db.exec(`CREATE TABLE IF NOT EXISTS departments (
    dept_id INTEGER PRIMARY KEY,
    dept_name TEXT,
    location TEXT
    )`)

office2_db.exec(`CREATE TABLE IF NOT EXISTS employees (
    emp_id INTEGER PRIMARY KEY,
    name TEXT,
    salary INTEGER,
    dept_id INTEGER REFERENCES departments(dept_id)
    )`)

// 3 Insert these departments, printing each new id: IT (Chennai), HR (Bangalore), Sales (Hyderabad), Marketing (Chennai).
// const insert = office2_db.prepare("INSERT INTO departments (dept_name,location) VALUES (?,?)")
// const insert1= insert.run("IT","Chennai")
// const insert2= insert.run("HR","Bangalore")
// const insert3= insert.run("Sales","Hyderabad")
// const insert4= insert.run("Marketing","Chennai")
// console.log('insert1 :>> ', insert1.lastInsertRowid,insert2.lastInsertRowid,insert3.lastInsertRowid,insert4.lastInsertRowid);

// 4 Insert these employees with one prepared command, printing each new id: 
// Anand (IT, 60000), Bhavya (HR, 45000), Charan (IT, 75000), Deepa (Sales, 40000), Eswar (Sales, 52000), Fathima (IT, 68000), 
// Gokul (HR, 38000). Use the correct dept_id for each department.

// const insert = office2_db.prepare("INSERT INTO employees (name,dept_id,salary) VALUES (?,?,?)")
// const insert1 = insert.run("Anand",1,60000)
// const insert2 = insert.run("Bhavya",2,45000)
// const insert3 = insert.run("Charan",1,75000)
// const insert4 = insert.run("Deepa",3,40000)
// const insert5 = insert.run("Eswar",3,52000)
// const insert6 = insert.run("Fathima",1,68000)
// const insert7 = insert.run("Gokul",2,38000)
// console.log(' :>> ',insert1.lastInsertRowid,insert2.lastInsertRowid,insert3.lastInsertRowid,insert4.lastInsertRowid,insert5.lastInsertRowid,insert6.lastInsertRowid,insert7.lastInsertRowid );

// 5 Insert Imran with salary 35000 and no department.
// const insert = office2_db.prepare("INSERT INTO employees (name,dept_id,salary) VALUES (?,?,?)")
// const inster1 = insert.run("Imran",null,35000)
// console.log(' :>> ', inster1.lastInsertRowid);

//  6 Try inserting an employee "Test" with dept_id 99. What happens, and why? Then remove that line.
// const insert = office2_db.prepare("INSERT INTO employees (name,dept_id,salary) VALUES (?,?,?)")
// const inster1 = insert.run("Test",99,20000)
// console.log(' inster1:>> ', inster1); foregin key constrain failed because its on so check that dept_id

// 7 Make sure running the file again doesn't insert anything twice. sure

// 8 Show every employee's name, salary, and department name. Only employees who belong to a department.
// 9 Show the same as Task 8, but using short names for both tables.
// const show = office2_db.prepare("SELECT e.name,e.salary,d.dept_name FROM employees e JOIN departments d ON e.dept_id = d.dept_id").all()
// console.log('show :>> ', show);

// 10 Show all employees with their department name, including employees who have no department.
// const show = office2_db.prepare("SELECT e.name , d.dept_name  FROM employees e LEFT JOIN departments d ON e.dept_id = d.dept_id").all()
// console.log('show :>> ', show);

// 11 Show all departments with their employees' names, including departments that have no employees.
// const show = office2_db.prepare("SELECT d.dept_name,e.name FROM departments d LEFT JOIN employees e ON e.dept_id = d.dept_id").all()
// console.log('show :>> ', show);

// 12 Show only departments that have no employees.
// const show = office2_db.prepare("SELECT d.dept_name FROM departments d LEFT JOIN employees e ON e.dept_id = d.dept_id WHERE e.dept_id IS NULL").all()
// console.log('show :>> ', show);

// 13 Show only employees who have no department.
// const show = office2_db.prepare("SELECT e.name FROM employees e LEFT JOIN departments d ON e.dept_id = d.dept_id WHERE d.dept_name IS NULL").all()
// console.log('show :>> ', show);

// 14 Show the name, salary, and location of employees who work in Chennai, highest salary first.
// const show = office2_db.prepare("SELECT e.name,e.salary,d.location FROM employees e JOIN departments d ON e.dept_id = d.dept_id WHERE d.location = ? ORDER BY e.salary DESC ").all("Chennai")
// console.log('show :>> ', show);

// 15 Show employees in IT or Sales who earn more than 50000, with their department name.
// const show = office2_db.prepare("SELECT e.name, e.salary, d.dept_name FROM employees e JOIN departments d ON e.dept_id = d.dept_id WHERE (d.dept_name = ? OR d.dept_name = ?) AND e.salary > ?"").all("IT","Sales")
// console.log('show :>> ', show);

// 16 Show the highest paid employee with their department name, as a single object.
// const show = office2_db.prepare("SELECT e.name,e.salary,d.dept_name FROM employees e  JOIN departments d ON e.dept_id = d.dept_id ORDER BY e.salary DESC LIMIT 1").get()
// console.log('show :>> ', show);

// 17 Show each department name and how many employees it has. Departments with no employees should not appear.
// const show = office2_db.prepare("SELECT d.dept_name AS DepartmentName, COUNT(*) AS NumEmp FROM employees e JOIN departments d ON e.dept_id = d.dept_id GROUP BY d.dept_name ").all()
// console.log('show :>> ', show);

// 18 Show each department name and its total salary, highest first.
// const show = office2_db.prepare("SELECT d.dept_name, SUM(e.salary) AS total_salary FROM departments d JOIN employees e ON e.dept_id = d.dept_id GROUP BY d.dept_name ORDER BY total_salary DESC").all()
// console.log('show :>> ', show);

// 19 Show each department name and its average salary rounded to 2 decimals, only departments where the average is above 50000.
// const show = office2_db.prepare("SELECT d.dept_name, ROUND(AVG(e.salary), 2) AS avg_salary FROM employees e JOIN departments d ON e.dept_id = d.dept_id GROUP BY d.dept_name HAVING AVG(e.salary) > ?").all(50000)
// console.log('show :>> ', show);

// 20 Show each location and how many employees work there.
// const show = office2_db.prepare("SELECT d.location, COUNT(*) AS total FROM departments d JOIN employees e ON e.dept_id = d.dept_id GROUP BY d.location").all()
// console.log('show :>> ', show);

// 21 Show the department with the lowest total salary, as a single object.
// const show = office2_db.prepare("`SELECT d.dept_name, SUM(e.salary) AS total_salary FROM departments d JOIN employees e ON e.dept_id = d.dept_id GROUP BY d.dept_name ORDER BY total_salary LIMIT 1").get()
// console.log('show :>> ', show);

// 22 Imran joins Marketing. Update him using his id, then run Task 12 again. What changed?
// const show = office2_db.prepare("UPDATE employees SET dept_id = ? WHERE emp_id = ?").run(4,8)
// console.log('show :>> ', show);

// 23 Try deleting the HR department. What happens, and why?
// const show = office2_db.prepare("DELETE FROM departments WHERE dept_name = ?").run("HR");
// console.log('show :>> ', show);

// 24 
// "SELECT name, dept_name FROM employees JOIN departments" that reference id missing
// "SELECT employees.name, d.dept_name FROM employees e JOIN departments d ON e.dept_id = d.dept_id" table aliases
// "SELECT e.name, d.dept_name FROM employees e JOIN departments d ON e.dept_id = d.dept_id WHERE d.dept_name = ? ORDER BY e.salary GROUP BY d.dept_name"

// 25 
// "SELECT d.dept_name, e.name FROM departments d LEFT JOIN employees e ON d.dept_id = e.dept_id" departname and emp name return
// "SELECT d.dept_name, e.name FROM employees e LEFT JOIN departments d ON d.dept_id = e.dept_id" depid and emp nam retur 

// 26 