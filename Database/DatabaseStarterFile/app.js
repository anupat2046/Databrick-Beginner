
const express = require('express');
const mysql = require('mysql2');
const app = express();

 // สร้าง API endpoint ที่รับ request แบบ GET ที่ path /students (table) หลังจากที่ Import data (Database\DatabaseStarterFile\pim_database.sql) ไปที่ database (http://localhost/phpmyadmin) แล้ว
app.get('/students', (req, res) => {
 const connection = mysql.createConnection({
   host: 'localhost',
   user: 'root',
   password: '',
   database: 'student_database', // ชื่อ database ที่สร้างขึ้นใน phpmyadmin
 });

 // เปิด connection ไปที่ database
 connection.connect();

 connection.query('SELECT * from students', (err, rows, fields) => {
   if (err) throw err;

   // return response กลับไปหา client โดยแปลง record เป็น json array
   res.json(rows);
 });

 // ปิด connection
 connection.end();
});

app.listen(3000, () => {
 console.log('server started on port 3000!');
});

 // เปิด server ที่ port 3000 โดยคลิ้กขวาเเล้ว คลิ้ก Open integrated Terminal 
 // install dependencies โดยพิมพ์คำสั่ง npm install express mysql2 nodemon
 // รัน server โดยพิมพ์คำสั่ง npx nodemon app.js

 // ทดสอบ API โดยเปิด web browser หรือ postman เเล้วพิมพ์ URL http://localhost:3000/students