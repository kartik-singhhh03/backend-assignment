const express = require('express');
const router = express.Router();
const { createContent, getContent } = require('./content.controller');
const authMiddleware = require('../../middleware/authMiddleware');

router.post('/', authMiddleware, createContent);
router.get('/', authMiddleware, getContent);

module.exports = router;
