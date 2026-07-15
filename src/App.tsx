import React, { useState, useEffect } from "react";
import { City, WeatherData } from "./types";
import SearchBar from "./components/SearchBar";
import HeroCard from "./components/HeroCard";
import ForecastGrid from "./components/ForecastGrid";
import WeatherChart from "./components/WeatherChart";
import RecommendationEngine from "./components/RecommendationEngine";
import SkeletonLoader from "./components/SkeletonLoader";
import WeatherIcon from "./components/WeatherIcon";
import { motion } from "motion/react";

// Default pre-selected city: New Delhi
const DEFAULT_CITY: City = {
  id: 1261481,
  name: "New Delhi",
  latitude: 28.6139,
  longitude: 77.2090,
  country: "India",
  admin1: "Delhi",
  country_code: "IN",
};

// Popular city presets for easy navigation
const POPULAR_CITIES: City[] = [
  DEFAULT_CITY,
  {
    id: 524901,
    name: "Moscow",
    latitude: 55.7558,
    longitude: 37.6173,
    country: "Russia",
    admin1: "Moscow",
    country_code: "RU",
  },
  {
    id: 2800866,
    name: "Brussels",
    latitude: 50.8503,
    longitude: 4.3517,
    country: "Belgium",
    admin1: "Brussels-Capital",
    country_code: "BE",
  },
  {
    id: 1850147,
    name: "Tokyo",
    latitude: 35.6895,
    longitude: 139.6917,
    country: "Japan",
    admin1: "Tokyo",
    country_code: "JP",
  },
  {
    id: 6094817,
    name: "Ottawa",
    latitude: 45.4215,
    longitude: -75.6972,
    country: "Canada",
    admin1: "Ontario",
    country_code: "CA",
  },
];

export default function App() {
  const [selectedCity, setSelectedCity] = useState<City>(DEFAULT_CITY);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch forecast data whenever selectedCity changes
  useEffect(() => {
    let isMounted = true;
    
    async function fetchWeather() {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(
          `/api/forecast?latitude=${selectedCity.latitude}&longitude=${selectedCity.longitude}`
        );
        if (!response.ok) {
          throw new Error("Unable to retrieve weather forecast for this location.");
        }
        const data: WeatherData = await response.json();
        
        if (isMounted) {
          setWeatherData(data);
        }
      } catch (err: any) {
        if (isMounted) {
          setError(err.message || "Failed to load forecast data. Please try again.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    fetchWeather();

    return () => {
      isMounted = false;
    };
  }, [selectedCity]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans" id="app-wrapper">
      {/* Top Banner / Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-40" id="app-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-gradient-to-tr from-blue-500 to-indigo-600 rounded-2xl text-white shadow-md shadow-blue-500/20">
              <WeatherIcon name="Sun" className="h-6 w-6 animate-spin-slow" />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight font-sans text-slate-900 leading-none">
                Weather Intelligence
              </h1>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 font-sans">
                Real-time Insights Engine
              </span>
            </div>
          </div>

          {/* Quick Preset Buttons */}
          <div className="flex items-center space-x-1.5 overflow-x-auto max-w-full no-scrollbar py-1" id="presets-container">
            {POPULAR_CITIES.map((city) => {
              const isSelected = city.id === selectedCity.id;
              return (
                <button
                  key={city.id}
                  onClick={() => setSelectedCity(city)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold font-sans tracking-wide transition-all ${
                    isSelected
                      ? "bg-blue-500 text-white shadow-xs"
                      : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {city.name}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content Stage */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8" id="app-main-content">
        {/* City Search Bar */}
        <section id="search-section">
          <SearchBar onSelectCity={setSelectedCity} isLoading={isLoading} />
        </section>

        {/* Error Fallback Panel */}
        {error ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 bg-rose-50 border border-rose-100 rounded-3xl text-center max-w-2xl mx-auto space-y-4"
            id="error-fallback-panel"
          >
            <div className="p-3 bg-rose-100 text-rose-600 rounded-full inline-block">
              <WeatherIcon name="AlertCircle" className="h-8 w-8" />
            </div>
            <h3 className="text-lg font-bold font-sans text-rose-950">
              Oops! Something went wrong
            </h3>
            <p className="text-sm font-sans text-rose-800 leading-relaxed">
              {error}
            </p>
            <button
              onClick={() => setSelectedCity(DEFAULT_CITY)}
              className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold font-sans shadow-sm transition-colors"
            >
              Reset to New York
            </button>
          </motion.div>
        ) : isLoading || !weatherData ? (
          /* Loading fallback shimmering skeleton */
          <SkeletonLoader />
        ) : (
          /* Dashboard Elements with subtle fade-in transitions */
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-8"
            id="weather-dashboard"
          >
            {/* Row 1: Hero Weather Details */}
            <HeroCard city={selectedCity} weatherData={weatherData} />

            {/* Row 2: Recommendation Intelligence Cards */}
            <RecommendationEngine weatherData={weatherData} />

            {/* Row 3: Extended forecast grid */}
            <ForecastGrid weatherData={weatherData} />

            {/* Row 4: Analytics Chart section */}
            <WeatherChart weatherData={weatherData} />
          </motion.div>
        )}
      </main>

      {/* Footer Area */}
      <footer className="bg-white border-t border-slate-100 py-6 mt-12 text-center" id="app-footer">
        <p className="text-xs font-sans font-semibold text-slate-400 uppercase tracking-widest">
          Weather Intelligence App &bull; Powered by Open-Meteo API
        </p>
        <p className="text-[10px] text-slate-300 font-sans mt-1">
          Designed for high-performance localized forecasts and contextual intelligence.
        </p>
      </footer>
    </div>
  );
}
