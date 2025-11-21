import express from 'express';
import { getWeather, searchCity } from '../controllers/weatherController';

const router = express.Router();

router.get('/', getWeather);
router.get('/search', searchCity);

export default router;
