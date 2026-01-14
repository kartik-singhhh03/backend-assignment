const express = require('express');
const router = express.Router();
const { createSetting, getSettings } = require('./settings.controller');
const authMiddleware = require('../../middleware/authMiddleware');

router.post('/', authMiddleware, createSetting);
router.get('/', authMiddleware, getSettings);

module.exports = router;
