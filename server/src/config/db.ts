import mongoose from 'mongoose';

export let isConnected = false;

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/weather-clone', {
            serverSelectionTimeoutMS: 5000
        });
        isConnected = true;
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`MongoDB Connection Error: ${error}`);
        console.log("Falling back to in-memory storage for favorites.");
        isConnected = false;
    }
};

export default connectDB;
