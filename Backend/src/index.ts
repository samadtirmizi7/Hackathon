import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { readData } from './utils/jsonDb';
import authRoutes from './routes/authRoutes';
import appointmentRoutes from './routes/appointmentRoutes';
import recordRoutes from './routes/recordRoutes';

// Load env vars
dotenv.config();

// Initialize JSON files
['users', 'appointments', 'records'].forEach(collection => readData(collection));

const app = express();

// Simple Request Logger
app.use((req, res, next) => {
    console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
    if (Object.keys(req.body).length > 0) {
        console.log('Body:', JSON.stringify(req.body, null, 2));
    }
    next();
});

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/records', recordRoutes);

// Basic Route
app.get('/', (req: Request, res: Response) => {
    res.json({ message: 'Healthcare API is running...' });
});

// Global Error Handler
app.use((err: any, req: Request, res: Response, next: any) => {
    console.error('SERVER ERROR:', err.stack);
    res.status(500).json({ message: 'Internal Server Error', error: err.message });
});

// Start Server
const PORT = Number(process.env.PORT) || 5000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT} 🚀`);
    console.log(`Accessible at http://localhost:${PORT} and on your local network`);
});
