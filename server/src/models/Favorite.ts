import mongoose from 'mongoose';

const favoriteSchema = new mongoose.Schema({
    userId: { type: String, required: true, default: 'dummy-user' },
    name: { type: String, required: true },
    lat: { type: Number, required: true },
    lon: { type: Number, required: true },
    country: { type: String },
    admin1: { type: String }, // State/Region
}, { timestamps: true });

export default mongoose.model('Favorite', favoriteSchema);
