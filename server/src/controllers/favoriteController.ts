import { Request, Response } from 'express';
import Favorite from '../models/Favorite';
import { isConnected } from '../config/db';

// In-memory fallback
let localFavorites: any[] = [];

export const getFavorites = async (req: Request, res: Response) => {
    if (isConnected) {
        try {
            const favorites = await Favorite.find({ userId: 'dummy-user' }).sort({ createdAt: -1 });
            res.json(favorites);
        } catch (error) {
            res.status(500).json({ message: 'Error fetching favorites' });
        }
    } else {
        res.json(localFavorites);
    }
};

export const addFavorite = async (req: Request, res: Response) => {
    const { name, lat, lon, country, admin1 } = req.body;

    if (isConnected) {
        try {
            const exists = await Favorite.findOne({ userId: 'dummy-user', lat, lon });
            if (exists) {
                return res.status(400).json({ message: 'Location already in favorites' });
            }

            const favorite = await Favorite.create({
                userId: 'dummy-user',
                name,
                lat,
                lon,
                country,
                admin1
            });

            res.status(201).json(favorite);
        } catch (error) {
            res.status(500).json({ message: 'Error adding favorite' });
        }
    } else {
        const exists = localFavorites.find(f => f.lat === lat && f.lon === lon);
        if (exists) {
            return res.status(400).json({ message: 'Location already in favorites' });
        }
        const favorite = {
            _id: Date.now().toString(),
            userId: 'dummy-user',
            name,
            lat,
            lon,
            country,
            admin1,
            createdAt: new Date()
        };
        localFavorites.unshift(favorite);
        res.status(201).json(favorite);
    }
};

export const removeFavorite = async (req: Request, res: Response) => {
    const { id } = req.params;

    if (isConnected) {
        try {
            await Favorite.findByIdAndDelete(id);
            res.json({ message: 'Favorite removed' });
        } catch (error) {
            res.status(500).json({ message: 'Error removing favorite' });
        }
    } else {
        localFavorites = localFavorites.filter(f => f._id !== id);
        res.json({ message: 'Favorite removed' });
    }
};
