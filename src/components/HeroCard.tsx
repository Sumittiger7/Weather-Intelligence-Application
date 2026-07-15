import React from "react";
import { City, WeatherData } from "../types";
import { getWeatherCondition } from "../utils";
import WeatherIcon from "./WeatherIcon";

interface HeroCardProps {
  city: City;
  weatherData: WeatherData;
}

export default function HeroCard({ city, weatherData }: HeroCardProps) {
  const current = weatherData.current;
  const daily = weatherData.daily;
  
  // Current weather code details
  const condition = getWeatherCondition(current.weather_code, current.is_day);

  // High / Low for the current day
  const highTemp = daily.temperature_2m_max[0];
  const lowTemp = daily.temperature_2m_min[0];

  // Current UV index (from hourly at current index or daily UV index max)
  const currentUV = daily.uv_index_max[0]; // Let's use maximum UV for simplicity, or grab the daily UV peak

  return (
    <div className="w-full bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden" id="weather-hero-card">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Main visual panel (glowing gradient matching the weather condition) */}
        <div className={`lg:col-span-5 p-8 flex flex-col justify-between bg-gradient-to-br ${condition.bgGradient} transition-all duration-300 relative overflow-hidden`} id="weather-hero-visual-panel">
          {/* Subtle ambient overlays */}
          <div className="absolute inset-0 bg-black/5 mix-blend-overlay"></div>
          
          <div className="relative z-10">
            <div className="flex items-center space-x-2 text-white/80 font-sans font-medium mb-1">
              <WeatherIcon name="MapPin" className="h-4 w-4" />
              <span className="text-sm tracking-wide">Current Location</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight font-sans text-white truncate">
              {city.name}
            </h2>
            <p className="text-white/80 font-sans text-sm tracking-wide font-medium">
              {city.admin1 ? `${city.admin1}, ` : ""}{city.country}
            </p>
          </div>

          <div className="my-10 flex items-center justify-between relative z-10">
            <div>
              <div className="text-7xl font-extrabold tracking-tighter text-white font-sans flex items-start">
                {Math.round(current.temperature_2m)}
                <span className="text-4xl font-light mt-1">°C</span>
              </div>
              <p className="text-white font-semibold text-lg font-sans mt-2 tracking-wide flex items-center space-x-1">
                <span>{condition.label}</span>
              </p>
            </div>
            <div className="p-3 bg-white/10 rounded-3xl backdrop-blur-md">
              <WeatherIcon name={condition.iconName} className="h-20 w-20 text-white drop-shadow-md" />
            </div>
          </div>

          <div className="relative z-10 flex items-center space-x-4 border-t border-white/20 pt-4">
            <div className="flex items-center space-x-1.5 text-white">
              <WeatherIcon name="ArrowUp" className="h-4 w-4 text-white/80" />
              <span className="text-xs font-sans text-white/80">High:</span>
              <span className="text-sm font-sans font-bold">{highTemp.toFixed(1)}°C</span>
            </div>
            <div className="h-3 w-px bg-white/20"></div>
            <div className="flex items-center space-x-1.5 text-white">
              <WeatherIcon name="ArrowDown" className="h-4 w-4 text-white/80" />
              <span className="text-xs font-sans text-white/80">Low:</span>
              <span className="text-sm font-sans font-bold">{lowTemp.toFixed(1)}°C</span>
            </div>
          </div>
        </div>

        {/* Detailed metrics grid */}
        <div className="lg:col-span-7 p-8 flex flex-col justify-center" id="weather-hero-metrics-panel">
          <h3 className="text-xs font-bold font-sans uppercase tracking-widest text-slate-400 mb-6">
            Detailed Weather Conditions
          </h3>
          <div className="grid grid-cols-2 gap-6">
            {/* Feels Like */}
            <div className="flex items-center space-x-4 p-4 bg-slate-50 rounded-2xl border border-slate-100/50 hover:border-slate-200/50 transition-colors">
              <div className="p-3 bg-blue-50 text-blue-500 rounded-xl">
                <WeatherIcon name="Thermometer" className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-sans font-medium text-slate-400">Feels Like</p>
                <p className="text-lg font-bold font-sans text-slate-800">
                  {current.apparent_temperature.toFixed(1)}°C
                </p>
              </div>
            </div>

            {/* Humidity */}
            <div className="flex items-center space-x-4 p-4 bg-slate-50 rounded-2xl border border-slate-100/50 hover:border-slate-200/50 transition-colors">
              <div className="p-3 bg-teal-50 text-teal-500 rounded-xl">
                <WeatherIcon name="Droplets" className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-sans font-medium text-slate-400">Humidity</p>
                <p className="text-lg font-bold font-sans text-slate-800">
                  {current.relative_humidity_2m}%
                </p>
              </div>
            </div>

            {/* Wind Speed */}
            <div className="flex items-center space-x-4 p-4 bg-slate-50 rounded-2xl border border-slate-100/50 hover:border-slate-200/50 transition-colors">
              <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
                <WeatherIcon name="Wind" className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-sans font-medium text-slate-400">Wind Speed</p>
                <p className="text-lg font-bold font-sans text-slate-800">
                  {current.wind_speed_10m.toFixed(1)} km/h
                </p>
              </div>
            </div>

            {/* UV Index */}
            <div className="flex items-center space-x-4 p-4 bg-slate-50 rounded-2xl border border-slate-100/50 hover:border-slate-200/50 transition-colors">
              <div className="p-3 bg-rose-50 text-rose-500 rounded-xl">
                <WeatherIcon name="SunDim" className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-sans font-medium text-slate-400">UV Index</p>
                <p className="text-lg font-bold font-sans text-slate-800">
                  {currentUV.toFixed(1)}
                  <span className="text-xs font-semibold text-slate-400 ml-1.5 font-sans">
                    {currentUV >= 8 ? "(Very High)" : currentUV >= 6 ? "(High)" : currentUV >= 3 ? "(Mod)" : "(Low)"}
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Sunrise / Sunset Row */}
          <div className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-2 gap-4 text-center">
            <div className="flex items-center justify-center space-x-2 text-slate-500">
              <WeatherIcon name="Sun" className="h-4.5 w-4.5 text-amber-500 animate-pulse" />
              <span className="text-xs font-sans font-medium">Sunrise:</span>
              <span className="text-sm font-sans font-bold text-slate-700">
                {new Date(daily.sunrise[0]).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-slate-500">
              <WeatherIcon name="Moon" className="h-4.5 w-4.5 text-indigo-500 animate-pulse" />
              <span className="text-xs font-sans font-medium">Sunset:</span>
              <span className="text-sm font-sans font-bold text-slate-700">
                {new Date(daily.sunset[0]).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
