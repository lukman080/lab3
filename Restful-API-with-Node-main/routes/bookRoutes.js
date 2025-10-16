const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');
const authenticateToken = require('../middlewares/auth'); // นำเข้า Middleware

// --- PUBLIC ACCESS (GET) ---
// อนุญาตให้ทุกคนอ่านข้อมูลได้โดยไม่ต้องมี Token
router.get('/', bookController.getBooks);      // GET /api/books
router.get('/:id', bookController.getBookById); // GET /api/books/:id

// --- PROTECTED ACCESS (POST, PUT, DELETE) ---
// ต้องผ่านการตรวจสอบ Token ก่อน
router.post('/', authenticateToken, bookController.createBook); // POST /api/books
router.put('/:id', authenticateToken, bookController.updateBook);   // PUT /api/books/:id
router.delete('/:id', authenticateToken, bookController.deleteBook); // DELETE /api/books/:id

module.exports = router;
