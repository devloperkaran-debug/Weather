# Google Weather Clone

A full-stack weather application inspired by Google Weather's design. Built with React, TypeScript, Node.js, and MongoDB.

## Features

- **Current Weather**: Real-time temperature, conditions, and "feels like".
- **Hourly Forecast**: 24-hour scrollable forecast.
- **7-Day Forecast**: Daily high/low and conditions.
- **Weather Details**: Humidity, Wind, UV Index, Sunrise/Sunset, Pressure.
- **City Search**: Autocomplete search for cities worldwide.
- **Favorites**: Save your favorite locations (persisted in MongoDB or in-memory if DB unavailable).
- **Responsive Design**: Works on mobile, tablet, and desktop.

## Tech Stack

- **Frontend**: React, TypeScript, Vite, Tailwind CSS, Lucide React.
- **Backend**: Node.js, Express, TypeScript.
- **Database**: MongoDB (with Mongoose).
- **API**: Open-Meteo (Weather & Geocoding).

## Getting Started

### Prerequisites

- Node.js (v14+)
- MongoDB (optional, falls back to in-memory storage if not connected)

### Installation

1.  **Clone the repository**
    ```bash
    git clone <repo-url>
    cd weather
    ```

2.  **Setup Backend**
    ```bash
    cd server
    npm install
    ```
    Create a `.env` file in `server/` (optional, defaults provided):
    ```env
    PORT=5000
    MONGO_URI=mongodb://localhost:27017/weather-clone
    ```

3.  **Setup Frontend**
    ```bash
    cd ../client
    npm install
    ```

### Running the App

1.  **Start Backend**
    ```bash
    cd server
    npm run dev
    ```
    Server runs on `http://localhost:5000`.

2.  **Start Frontend**
    ```bash
    cd client
    npm run dev
    ```
    Frontend runs on `http://localhost:5173`.

3.  Open `http://localhost:5173` in your browser.

## Architecture

- **Client**: React app using Context API for state management (`WeatherContext`). Components are modular (`CurrentWeather`, `HourlyForecast`, etc.). Tailwind CSS is used for styling.
- **Server**: Express app with REST API endpoints.
    - `/api/weather`: Proxies requests to Open-Meteo.
    - `/api/favorites`: CRUD operations for favorite locations.
- **Data Flow**: Client fetches weather data from Server -> Server fetches from Open-Meteo -> Client renders data. Favorites are stored in MongoDB via Server.

## Assumptions

- Used Open-Meteo API as it is free and requires no API key, making it easier to run the project.
- Implemented a "dummy" user authentication for favorites since full auth was not required.
- If MongoDB is not running, the backend gracefully falls back to in-memory storage for favorites.
