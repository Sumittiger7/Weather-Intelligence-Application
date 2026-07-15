import React from "react";
import { WeatherData } from "../types";
import { getWeatherCondition, getShortDayName, formatDayOfWeek } from "../utils";
import WeatherIcon from "./WeatherIcon";

interface ForecastGridProps {
  weatherData: WeatherData;
}

export default function ForecastGrid({ weatherData }: ForecastGridProps) {
  const daily = weatherData.daily;

  return (
    <div className="w-full bg-white rounded-3xl border border-slate-100 p-6 shadow-sm" id="weather-forecast-section">
      <h3 className="text-sm font-bold font-sans uppercase tracking-widest text-slate-400 mb-6 flex items-center space-x-2">
        <WeatherIcon name="Compass" className="h-4 w-4" />
        <span>7-Day Extended Forecast</span>
      </h3>
      
      {/* Scrollable / Grid Wrapper */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-4" id="forecast-cards-grid">
        {daily.time.map((timeStr, index) => {
          // Calculate values
          const minTemp = daily.temperature_2m_min[index];
          const maxTemp = daily.temperature_2m_max[index];
          const weatherCode = daily.weather_code[index];
          const precipProb = daily.precipitation_probability_max[index];
          
          // Get weather details
          const condition = getWeatherCondition(weatherCode, 1); // standard day representation
          const dayName = getShortDayName(timeStr);
          const fullDayName = formatDayOfWeek(timeStr);
          const isToday = index === 0;

          return (
            <div
              key={timeStr}
              className={`flex flex-col items-center justify-between p-4 rounded-2xl border transition-all duration-300 ${
                isToday
                  ? "bg-blue-50/50 border-blue-100 ring-1 ring-blue-100/50"
                  : "bg-slate-50/30 border-slate-100 hover:border-slate-200 hover:bg-slate-50/75"
              }`}
            >
              <div className="text-center">
                <p className={`text-sm font-bold font-sans ${isToday ? "text-blue-600" : "text-slate-700"}`}>
                  {isToday ? "Today" : dayName}
                </p>
                <p className="text-[10px] font-sans text-slate-400 font-medium tracking-wide">
                  {new Date(timeStr).toLocaleDateString([], { month: "short", day: "numeric" })}
                </p>
              </div>

              <div className="my-4 flex flex-col items-center">
                <div className={`p-2 bg-white rounded-xl shadow-xs border border-slate-100 ${condition.iconColor}`}>
                  <WeatherIcon name={condition.iconName} className="h-8 w-8" />
                </div>
                <p className="text-[11px] font-sans font-semibold text-slate-500 mt-2 text-center line-clamp-1 h-4 max-w-[85px]" title={condition.label}>
                  {condition.label}
                </p>
              </div>

              <div className="w-full space-y-2 text-center">
                {/* Temp range bar */}
                <div className="flex items-center justify-center space-x-1.5">
                  <span className="text-xs font-sans text-slate-400 font-medium">
                    {Math.round(minTemp)}°
                  </span>
                  <div className="w-8 h-1 bg-slate-200 rounded-full overflow-hidden relative">
                    <div className="absolute top-0 bottom-0 left-1/4 right-1/4 bg-blue-500 rounded-full"></div>
                  </div>
                  <span className="text-xs font-sans font-bold text-slate-800">
                    {Math.round(maxTemp)}°
                  </span>
                </div>

                {/* Precipitation Probability */}
                <div className="flex items-center justify-center space-x-1 text-[10px] font-bold font-sans text-blue-500">
                  <WeatherIcon name="Droplets" className="h-3 w-3" />
                  <span>{precipProb}%</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
