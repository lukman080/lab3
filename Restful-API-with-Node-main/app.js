const express = require('express');//รันผ่านเว็บ
const cors = require('cors');// //รองรับการถ่า่ยโอน
require('dotenv').config();

const bookRoutes = require('./routes/bookRoutes');

const app = express()
app.use(cors())
app.use(express.json())

app.use('/api/books', bookRoutes);
//POST https://localhost:3000/api/books/3  
//PUT https://localhost:3000/api/books
//DELETE https://localhost:3000/api/books/3 
//GET https://localhost:3000/api/books
//GET https://localhost:3000/api/books/3 

const port = process.env.PORT || 3000
app.listen(port,() =>{
    console.log(`Server is running on port ${port}`);
});
