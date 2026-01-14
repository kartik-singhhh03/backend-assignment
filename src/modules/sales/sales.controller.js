const Sales = require('./sales.model');

// Create sale
const createSale = async (req, res) => {
    try {
        const { title, amount, status } = req.body;

        if (!title || !amount) {
            return res.status(400).json({ message: 'Title and amount are required' });
        }

        const sale = await Sales.create({
            title,
            amount,
            status
        });

        res.status(201).json({
            message: 'Sale created',
            data: sale
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all sales
const getSales = async (req, res) => {
    try {
        const sales = await Sales.find();
        res.json({
            message: 'Sales fetched',
            data: sales
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createSale, getSales };
