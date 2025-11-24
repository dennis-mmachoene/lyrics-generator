// routes/lyricsRoutes.js
const express = require('express');
const { generate } = require('../controllers/lyricsController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/generate', authMiddleware, generate);

module.exports = router;