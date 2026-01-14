const Analytics = require('./analytics.model');

// Create analytics item
const createAnalytics = async (req, res) => {
    try {
        const { name, value, status } = req.body;

        if (!name) {
            return res.status(400).json({ message: 'Name is required' });
        }

        const analytics = await Analytics.create({
            name,
            value,
            status
        });

        res.status(201).json({
            message: 'Analytics item created',
            data: analytics
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all analytics items
const getAnalytics = async (req, res) => {
    try {
        const analytics = await Analytics.find();
        res.json({
            message: 'Analytics items fetched',
            data: analytics
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createAnalytics, getAnalytics };
