# Quick Start Guide 🚀

Get your Weather Web App running in 3 minutes!

## Prerequisites Check ✓

```bash
# Check Node.js version (need v14+)
node --version

# Check npm
npm --version
```

## Installation (One-Time Setup)

```bash
# 1. Navigate to project
cd /Users/sid/Desktop/weather

# 2. Install all dependencies (root + client + server)
npm install && cd client && npm install && cd ../server && npm install && cd ..
```

## Running the App

### Option 1: Quick Start (Recommended) ⚡

```bash
# From the root directory, run both frontend and backend:
npm run dev
```

Then open: **http://localhost:5173**

### Option 2: Manual Start 🔧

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

## MongoDB Setup (Optional)

### If you have MongoDB installed:
```bash
# Start MongoDB
mongod

# The app will automatically connect to:
# mongodb://localhost:27017/weather-app
```

### If you DON'T have MongoDB:
**No problem!** The app will automatically use in-memory storage for favorites.

## Environment Variables (Optional)

Create `server/.env` if you want to customize:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/weather-app
```

## Troubleshooting

### Port Already in Use?
```bash
# Kill process on port 5000 (backend)
lsof -ti:5000 | xargs kill -9

# Kill process on port 5173 (frontend)
lsof -ti:5173 | xargs kill -9
```

### Dependencies Issues?
```bash
# Clear node_modules and reinstall
rm -rf node_modules client/node_modules server/node_modules
rm package-lock.json client/package-lock.json server/package-lock.json
npm install && cd client && npm install && cd ../server && npm install
```

### MongoDB Connection Failed?
**Don't worry!** The app works fine without MongoDB. Favorites will be stored in memory (lost on server restart).

## What's Running?

- **Frontend**: http://localhost:5173 (Vite dev server)
- **Backend**: http://localhost:5000 (Express server)
- **MongoDB**: mongodb://localhost:27017/weather-app (if installed)

## First Time Usage

1. **Allow Location Access** (optional) - Get weather for your current location
2. **Search for a City** - Type any city name in the search bar
3. **Add to Favorites** - Click the star icon to save locations
4. **Explore Features**:
   - Hover over days in the 7-day outlook to preview their 24-hour forecast
   - Click on a day to lock the 24-hour forecast view
   - Check detailed weather metrics in the sidebar

## Stopping the App

Press `Ctrl + C` in the terminal(s) running the dev servers.

---

**Need help?** Check the main [README.md](README.md) for detailed documentation.
