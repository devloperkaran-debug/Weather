import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db';
import weatherRoutes from './routes/weatherRoutes';
import favoriteRoutes from './routes/favoriteRoutes';

dotenv.config();

// connectDB(); removed

const app = express();

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));
app.use(express.json());

app.use('/api/weather', weatherRoutes);
app.use('/api/favorites', favoriteRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();
    } catch (err) {
        console.error('Failed to connect to DB, starting server anyway...');
    }

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();

process.on('unhandledRejection', (err) => {
    console.log('Unhandled Rejection:', err);
});

// Keep process alive
setInterval(() => { }, 10000);
