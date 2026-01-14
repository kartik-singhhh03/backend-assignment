const express = require('express');
const router = express.Router();
const { createAnalytics, getAnalytics } = require('./analytics.controller');
const authMiddleware = require('../../middleware/authMiddleware');

router.post('/', authMiddleware, createAnalytics);
router.get('/', authMiddleware, getAnalytics);

module.exports = router;
