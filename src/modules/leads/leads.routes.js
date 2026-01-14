const express = require('express');
const router = express.Router();
const { createLead, getLeads } = require('./leads.controller');
const authMiddleware = require('../../middleware/authMiddleware');

router.post('/', authMiddleware, createLead);
router.get('/', authMiddleware, getLeads);

module.exports = router;
