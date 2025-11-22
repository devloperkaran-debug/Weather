# Weather Web App 🌤️

A modern, full-stack weather application with real-time forecasts, interactive UI, and location management. Features a beautiful glassmorphic design with smooth animations and comprehensive weather data.

![Weather Web App](https://img.shields.io/badge/Status-Active-success)
![License](https://img.shields.io/badge/License-MIT-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)
![React](https://img.shields.io/badge/React-19.2-61dafb)
![Node.js](https://img.shields.io/badge/Node.js-14+-green)

## ✨ Features

### 🌡️ Weather Information
- **Current Weather**: Real-time temperature, conditions, and "feels like" temperature
- **24-Hour Forecast**: Scrollable hourly forecast with weather icons and temperatures
- **7-Day Outlook**: Daily high/low temperatures with weather conditions
- **Interactive Day Selection**: Click on any day to view its 24-hour forecast
- **Detailed Metrics**: Humidity, wind speed/direction, UV index, sunrise/sunset times, pressure, and visibility

### 🎨 User Experience
- **City Search**: Intelligent autocomplete search for cities worldwide using Open-Meteo Geocoding API
- **Favorite Locations**: Save and manage your favorite cities with persistent storage
- **Geolocation Support**: Automatically detect and display weather for your current location
- **Responsive Design**: Seamless experience across mobile, tablet, and desktop devices
- **Glassmorphic UI**: Modern design with smooth gradients, blur effects, and micro-animations
- **Hover Interactions**: Preview 24-hour forecasts by hovering over days in the 7-day outlook

### 🔧 Technical Features
- **Optimized Performance**: Debounced hover effects and memoized calculations prevent unnecessary re-renders
- **Fallback System**: Gracefully handles MongoDB connection failures with in-memory storage
- **Error Handling**: Comprehensive error boundaries and user-friendly error messages
- **Type Safety**: Full TypeScript implementation across frontend and backend
- **Real-time Updates**: Fresh weather data on every location change

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 19.2 with TypeScript
- **Build Tool**: Vite 7.2
- **Styling**: Tailwind CSS 4.1 with custom glassmorphic components
- **State Management**: React Context API
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **HTTP Client**: Axios

### Backend
- **Runtime**: Node.js with Express 5.1
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose ODM
- **API Proxy**: Custom proxy for Open-Meteo API
- **Environment**: dotenv for configuration

### External APIs
- **Weather Data**: [Open-Meteo API](https://open-meteo.com/) (free, no API key required)
- **Geocoding**: Open-Meteo Geocoding API for city search

## 📁 Project Structure

```
weather/
├── client/                    # Frontend React application
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── CurrentWeather.tsx
│   │   │   ├── DailyForecast.tsx      # 7-day outlook + 24h grid
│   │   │   ├── FavoritesList.tsx
│   │   │   ├── HourlyForecast.tsx
│   │   │   ├── SearchBar.tsx
│   │   │   └── WeatherDetails.tsx
│   │   ├── context/          # React Context for state management
│   │   │   └── WeatherContext.tsx
│   │   ├── pages/            # Page components
│   │   │   └── HomePage.tsx
│   │   ├── services/         # API service layer
│   │   │   └── api.ts
│   │   ├── types/            # TypeScript type definitions
│   │   │   └── weather.ts
│   │   ├── App.tsx           # Root component with error boundary
│   │   ├── main.tsx          # Entry point
│   │   └── index.css         # Global styles & Tailwind
│   ├── public/               # Static assets
│   ├── index.html
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── package.json
│
├── server/                    # Backend Express application
│   ├── src/
│   │   ├── config/           # Configuration files
│   │   │   └── db.ts         # MongoDB connection
│   │   ├── controllers/      # Route controllers
│   │   │   ├── favoriteController.ts
│   │   │   └── weatherController.ts
│   │   ├── models/           # Mongoose models
│   │   │   └── Favorite.ts
│   │   ├── routes/           # Express routes
│   │   │   ├── favoriteRoutes.ts
│   │   │   └── weatherRoutes.ts
│   │   └── index.ts          # Server entry point
│   ├── .env                  # Environment variables (not in git)
│   ├── nodemon.json          # Nodemon configuration
│   ├── tsconfig.json
│   └── package.json
│
├── .gitignore
├── package.json              # Root package with concurrent dev script
└── README.md                 # This file
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **MongoDB** (optional - app falls back to in-memory storage if unavailable)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd weather
   ```

2. **Install dependencies**
   ```bash
   # Install root dependencies (concurrently)
   npm install

   # Install server dependencies
   cd server
   npm install

   # Install client dependencies
   cd ../client
   npm install
   ```

3. **Configure environment variables** (optional)
   
   Create a `.env` file in the `server/` directory:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/weather-app
   ```
   
   If you don't create a `.env` file, the app will use these defaults.

### Running the Application

#### Option 1: Run Both Frontend and Backend Together (Recommended)

From the root directory:
```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend dev server on `http://localhost:5173`

#### Option 2: Run Separately

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

### Access the Application

Open your browser and navigate to:
```
http://localhost:5173
```

## 🎯 How It Works

### Data Flow

```
User Action (Search/Click)
        ↓
Frontend (React Context)
        ↓
API Service (Axios)
        ↓
Backend Express Server
        ↓
    ┌───┴───┐
    ↓       ↓
Open-Meteo  MongoDB
   API    (Favorites)
    ↓       ↓
    └───┬───┘
        ↓
Backend Response
        ↓
Frontend State Update
        ↓
UI Re-render
```

### Key Interactions

1. **Weather Data**: Client → Server → Open-Meteo API → Server → Client
2. **Favorites**: Client → Server → MongoDB → Server → Client
3. **Search**: Client → Server → Open-Meteo Geocoding → Server → Client

### MongoDB Usage

MongoDB stores **only favorite locations**:
- User ID (currently "dummy-user" - ready for authentication)
- City name, coordinates (lat/lon)
- Country and region information
- Timestamps (created/updated)

**Fallback**: If MongoDB is unavailable, favorites are stored in-memory (lost on server restart).

## 🔑 API Endpoints

### Weather Routes
- `GET /api/weather?lat={lat}&lon={lon}` - Get weather data for coordinates

### Favorite Routes
- `GET /api/favorites` - Get all favorite locations
- `POST /api/favorites` - Add a new favorite location
- `DELETE /api/favorites/:id` - Remove a favorite location

## 🎨 Design Highlights

- **Glassmorphic Cards**: Translucent backgrounds with backdrop blur
- **Gradient Backgrounds**: Dynamic color gradients with blur effects
- **Smooth Animations**: Hover effects, transitions, and loading states
- **Responsive Grid**: Adaptive layouts for all screen sizes
- **Interactive Elements**: Debounced hover previews, click-to-select days
- **Weather Icons**: Context-aware icons (sun/moon based on time of day)

## ⚡ Performance Optimizations

- **Memoization**: `useMemo` and `useCallback` prevent unnecessary re-renders
- **Debounced Hover**: 150ms delay on hover state updates for smooth UX
- **CSS-only Hover Effects**: Instant visual feedback without state changes
- **Lazy Loading**: Components render only when needed
- **Optimized Calculations**: Cached hourly data calculations

## 🔮 Future Enhancements

### Suggested Features
1. **User Authentication** - Replace dummy user with real auth (JWT/OAuth)
2. **Weather Alerts** - Notify users of severe weather conditions
3. **Weather Data Caching** - Cache API responses to reduce calls and improve speed
4. **User Preferences** - Temperature units (C/F), wind speed units, theme selection
5. **Search History** - Quick access to recently searched locations
6. **Weather Comparisons** - Compare weather across multiple cities
7. **Historical Data** - View past weather patterns and trends
8. **Activity Recommendations** - Suggest activities based on weather conditions
9. **Social Sharing** - Share weather updates with friends
10. **PWA Support** - Offline functionality and installable app

## 🐛 Known Issues & Limitations

- Currently uses a "dummy-user" ID for all favorites (no real authentication)
- Weather data is fetched fresh on every request (no caching)
- No offline support (requires active internet connection)
- Limited to locations available in Open-Meteo database

## 📝 Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `5000` | Backend server port |
| `MONGO_URI` | `mongodb://localhost:27017/weather-app` | MongoDB connection string |

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Weather data provided by [Open-Meteo](https://open-meteo.com/)
- Icons by [Lucide](https://lucide.dev/)
- Design inspired by modern weather applications
- Built with ❤️ using React, TypeScript, and Node.js

## 📧 Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Made with ☀️ and ⛈️**
