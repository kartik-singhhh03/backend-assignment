const Dashboard = require('./dashboard.model');

// Create dashboard item
const createDashboard = async (req, res) => {
    try {
        const { title, description, status } = req.body;

        if (!title) {
            return res.status(400).json({ message: 'Title is required' });
        }

        const dashboard = await Dashboard.create({
            title,
            description,
            status
        });

        res.status(201).json({
            message: 'Dashboard item created',
            data: dashboard
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all dashboard items
const getDashboards = async (req, res) => {
    try {
        const dashboards = await Dashboard.find();
        res.json({
            message: 'Dashboard items fetched',
            data: dashboards
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createDashboard, getDashboards };
