const { pool } = require('../config/db');

const getExpenses = async (req, res) => {
    try {
        const expenses = await pool.query(
            'SELECT * FROM expenses WHERE user_id = $1 ORDER BY date DESC, created_at DESC',
            [req.user.id]
        );
        res.json(expenses.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error fetching expenses.' });
    }
};

const getExpense = async (req, res) => {
    try {
        const { id } = req.params;
        const expense = await pool.query(
            'SELECT * FROM expenses WHERE id = $1 AND user_id = $2',
            [id, req.user.id]
        );
        
        if (expense.rows.length === 0) {
            return res.status(404).json({ message: 'Expense not found.' });
        }

        res.json(expense.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error fetching expense.' });
    }
};

const createExpense = async (req, res) => {
    try {
        const { title, amount, category, type, date, note } = req.body;

        if (!title || !amount || !category || !type || !date) {
            return res.status(400).json({ message: 'All fields except note are required.' });
        }

        const newExpense = await pool.query(
            'INSERT INTO expenses (user_id, title, amount, category, type, date, note) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
            [req.user.id, title, amount, category, type, date, note]
        );

        res.status(201).json(newExpense.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error creating expense.' });
    }
};

const updateExpense = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, amount, category, type, date, note } = req.body;

        const checkExpense = await pool.query(
            'SELECT * FROM expenses WHERE id = $1 AND user_id = $2',
            [id, req.user.id]
        );

        if (checkExpense.rows.length === 0) {
            return res.status(404).json({ message: 'Expense not found or unauthorized.' });
        }

        const updatedExpense = await pool.query(
            'UPDATE expenses SET title = $1, amount = $2, category = $3, type = $4, date = $5, note = $6 WHERE id = $7 AND user_id = $8 RETURNING *',
            [
                title || checkExpense.rows[0].title,
                amount || checkExpense.rows[0].amount,
                category || checkExpense.rows[0].category,
                type || checkExpense.rows[0].type,
                date || checkExpense.rows[0].date,
                note,
                id,
                req.user.id
            ]
        );

        res.json(updatedExpense.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error updating expense.' });
    }
};

const deleteExpense = async (req, res) => {
    try {
        const { id } = req.params;

        const checkExpense = await pool.query(
            'SELECT * FROM expenses WHERE id = $1 AND user_id = $2',
            [id, req.user.id]
        );

        if (checkExpense.rows.length === 0) {
            return res.status(404).json({ message: 'Expense not found or unauthorized.' });
        }

        await pool.query('DELETE FROM expenses WHERE id = $1 AND user_id = $2', [id, req.user.id]);
        res.json({ message: 'Expense deleted successfully.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error deleting expense.' });
    }
};

module.exports = {
    getExpenses,
    getExpense,
    createExpense,
    updateExpense,
    deleteExpense
};
