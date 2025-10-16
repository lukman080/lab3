const pool = require('../db/db'); // ต้องปรับเส้นทางให้ถูกต้อง

// --- CREATE (POST) ---
exports.createBook = async (req, res) => {
    try {
        const { title, author, published_year } = req.body;
        const result = await pool.query(
            'INSERT INTO books(title, author, published_year) VALUES ($1, $2, $3) RETURNING *',
            [title, author, published_year]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error('Error in createBook:', err.message);
        res.status(500).json({ error: 'Failed to create book', details: err.message });
    }
};

// --- UPDATE (PUT) ---
exports.updateBook = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, author, published_year } = req.body;
        const result = await pool.query(
            'UPDATE books SET title=$1, author=$2, published_year=$3 WHERE id=$4 RETURNING *',
            [title, author, published_year, id]
        );
        if (result.rows.length === 0) {
             return res.status(404).json({ error: 'Book not found' });
        }
        res.json(result.rows[0]);
    } catch (err) {
        console.error('Error in updateBook:', err.message);
        res.status(500).json({ error: 'Failed to update book', details: err.message });
    }
};

// --- DELETE (DELETE) ---
exports.deleteBook = async (req, res) => {
    try {
        // ใช้ RETURNING id เพื่อตรวจสอบว่ามีการลบแถวหรือไม่
        const result = await pool.query('DELETE FROM books WHERE id = $1 RETURNING id', [req.params.id]);
        
        if (result.rowCount === 0) {
             return res.status(404).json({ error: 'Book not found for deletion' });
        }
        
        res.sendStatus(204); // No Content
    } catch (err) {
        console.error('Error in deleteBook:', err.message);
        res.status(500).json({ error: 'Failed to delete book', details: err.message });
    }
};

// --- READ ALL (GET) ---
exports.getBooks = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM books ORDER BY id ASC');
        res.json(result.rows);
    } catch (err) {
        console.error('Error in getBooks:', err.message);
        res.status(500).json({ error: 'Failed to fetch books', details: err.message });
    }
};

// --- READ BY ID (GET) ---
exports.getBookById = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('SELECT * FROM books WHERE id = $1', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Book not found' });
        }
        res.json(result.rows[0]);
    } catch (err) {
        console.error('Error in getBookById:', err.message);
        res.status(500).json({ error: 'Failed to fetch book', details: err.message });
    }
};
