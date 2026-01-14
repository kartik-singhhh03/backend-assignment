const Lead = require('./leads.model');

// Create lead
const createLead = async (req, res) => {
    try {
        const { name, email, status } = req.body;

        if (!name || !email) {
            return res.status(400).json({ message: 'Name and email are required' });
        }

        const lead = await Lead.create({
            name,
            email,
            status
        });

        res.status(201).json({
            message: 'Lead created',
            data: lead
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all leads
const getLeads = async (req, res) => {
    try {
        const leads = await Lead.find();
        res.json({
            message: 'Leads fetched',
            data: leads
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createLead, getLeads };
