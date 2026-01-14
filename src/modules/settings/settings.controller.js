const Settings = require('./settings.model');

// Create setting
const createSetting = async (req, res) => {
    try {
        const { key, value } = req.body;

        if (!key || !value) {
            return res.status(400).json({ message: 'Key and value are required' });
        }

        const setting = await Settings.create({
            key,
            value
        });

        res.status(201).json({
            message: 'Setting created',
            data: setting
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all settings
const getSettings = async (req, res) => {
    try {
        const settings = await Settings.find();
        res.json({
            message: 'Settings fetched',
            data: settings
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createSetting, getSettings };
