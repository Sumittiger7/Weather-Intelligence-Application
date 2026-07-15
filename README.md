# Weather Intelligence App

A complete, production-ready full-stack **Weather Intelligence App** built with React (Vite), Tailwind CSS, Express, and Recharts. This app provides local city geocoding, current weather dashboards, extended forecasts, interactive weather trends charts, and a rule-based smart weather recommendations engine.

---

## Features

1. **City Search & Geocoding**: Search for cities globally via the Open-Meteo Geocoding API with high performance, smooth dropdown interactions, and detailed country/region subtext.
2. **Current Weather Dashboard**: Prominent, beautiful hero card displaying high/low limits, feels-like temperature, humidity, wind speeds, and UV Index with customized weather descriptions.
3. **7-Day Extended Forecast**: Adaptive horizontal grid highlighting days, custom condition icons, min/max limits, and precipitation probability.
4. **Interactive Weather Analytics**: Clear trend line and bar charts detailing the 24-hour hourly trend, allowing users to switch between a **Temperature Trend Line** and a **Precipitation Probability Bar Chart**.
5. **Smart Weather Recommendations**: Contextual recommendation engine parsing weather parameters and generating safety, health, and activity suggestions.
6. **Graceful Loading & Fallbacks**: Shimmering skeletons and robust error states handling empty results or connection limits seamlessly.

---

## Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, Recharts (Charts), Lucide React (Icons), Motion (Animations).
- **Backend/Server**: Node.js with Express, acting as a secure API proxy layer for the geocoding and forecast endpoints.
- **Containerization**: Multi-stage production `Dockerfile` paired with an optimised `nginx.conf` reverse proxy.

---

## Getting Started (Local Development)

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/)

### Installation & Run

1. **Clone or Extract the workspace files** to your local directory.
2. **Install Dependencies**:
   ```bash
   npm install
   ```
3. **Configure Environment Variables**:
   Create a `.env` file in the root directory (using `.env.example` as a template):
   ```env
   PORT=3000
   GEMINI_API_KEY="YOUR_KEY_HERE"
   ```
4. **Run in Development Mode**:
   ```bash
   npm run dev
   ```
   The backend Express server and Vite development bundler will spin up at `http://localhost:3000`.

---

## Production Build & Containerization

This repository contains ready-to-use Docker configuration files.

### 1. Build and Run via Docker Local Container

You can easily package and run the application as a highly optimized container served by Nginx:

1. **Build the Docker Image**:
   ```bash
   docker build -t weather-intelligence-app .
   ```

2. **Run the Container**:
   ```bash
   docker run -p 8080:80 --name weather-app-container weather-intelligence-app
   ```

3. **Access the Application**:
   Open your browser and navigate to `http://localhost:8080`.

### 2. Manual Production Build

If you wish to compile and start the Node.js production bundle directly:

1. **Compile Application**:
   ```bash
   npm run build
   ```
   This compiles the React static files into `dist/` and bundles the Express server using `esbuild` into a single standalone `dist/server.cjs` file.

2. **Run the server**:
   ```bash
   npm run start
   ```
   The production Express server will run and serve built assets from `dist/` at port `3000`.

---

## Project Structure

```text
├── src/
│   ├── components/       # Reusable components (SearchBar, WeatherChart, etc.)
│   ├── types.ts          # Shared TypeScript type signatures
│   ├── utils.ts          # Helpers (WMO Weather Code map, recommendation rules)
│   ├── App.tsx           # Primary React entry view
│   ├── index.css         # Tailwind global imports
│   └── main.tsx          # React render root
├── server.ts             # Express full-stack proxy & dev server
├── Dockerfile            # Multi-stage build definition
├── nginx.conf            # Nginx production proxy configuration
├── package.json          # Node dependencies and scripts
└── tsconfig.json         # TypeScript compiler configurations
```
