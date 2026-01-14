const express = require('express');
const cors = require('cors');
const errorMiddleware = require('./middleware/errorMiddleware');

// Import routes
const authRoutes = require('./modules/auth/auth.routes');
const dashboardRoutes = require('./modules/dashboard/dashboard.routes');
const analyticsRoutes = require('./modules/analytics/analytics.routes');
const leadsRoutes = require('./modules/leads/leads.routes');
const salesRoutes = require('./modules/sales/sales.routes');
const contentRoutes = require('./modules/content/content.routes');
const settingsRoutes = require('./modules/settings/settings.routes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/leads', leadsRoutes);
app.use('/api/sales', salesRoutes);
app.use('/api/content', contentRoutes);
app.use('/api/settings', settingsRoutes);

// Home route
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to Dashboard API' });
});

// Error middleware
app.use(errorMiddleware);

module.exports = app;
