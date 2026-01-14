const express = require('express');
const router = express.Router();
const { createDashboard, getDashboards } = require('./dashboard.controller');
const authMiddleware = require('../../middleware/authMiddleware');

router.post('/', authMiddleware, createDashboard);
router.get('/', authMiddleware, getDashboards);

module.exports = router;
