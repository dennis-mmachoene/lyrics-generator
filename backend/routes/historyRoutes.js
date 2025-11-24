// routes/historyRoutes.js
const express = require('express');
const { getHistory, deleteHistory } = require('../controllers/historyController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', authMiddleware, getHistory);
router.delete('/:id', authMiddleware, deleteHistory);

module.exports = router;