const Content = require('./content.model');

// Create content
const createContent = async (req, res) => {
    try {
        const { title, body, status } = req.body;

        if (!title) {
            return res.status(400).json({ message: 'Title is required' });
        }

        const content = await Content.create({
            title,
            body,
            status
        });

        res.status(201).json({
            message: 'Content created',
            data: content
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all content
const getContent = async (req, res) => {
    try {
        const content = await Content.find();
        res.json({
            message: 'Content fetched',
            data: content
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createContent, getContent };
