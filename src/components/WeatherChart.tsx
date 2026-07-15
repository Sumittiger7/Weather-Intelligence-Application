import React, { useState } from "react";
import { WeatherData } from "../types";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import WeatherIcon from "./WeatherIcon";

interface WeatherChartProps {
  weatherData: WeatherData;
}

type ChartType = "temperature" | "precipitation";

export default function WeatherChart({ weatherData }: WeatherChartProps) {
  const [chartType, setChartType] = useState<ChartType>("temperature");

  const hourly = weatherData.hourly;
  
  // Format the first 24 hours of data
  const chartData = hourly.time.slice(0, 24).map((timeStr, index) => {
    const date = new Date(timeStr);
    const hour = date.getHours().toString().padStart(2, "0") + ":00";
    return {
      hour,
      temp: parseFloat(hourly.temperature_2m[index].toFixed(1)),
      precipitation: hourly.precipitation_probability[index],
    };
  });

  return (
    <div className="w-full bg-white rounded-3xl border border-slate-100 p-6 shadow-sm" id="weather-analytics-chart">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <div>
          <h3 className="text-sm font-bold font-sans uppercase tracking-widest text-slate-400 flex items-center space-x-2">
            <WeatherIcon name="Gauge" className="h-4 w-4" />
            <span>Weather Analytics</span>
          </h3>
          <p className="text-xs text-slate-400 font-sans mt-1">
            Hourly trends for the next 24 hours
          </p>
        </div>

        {/* Toggle buttons */}
        <div className="flex bg-slate-100 p-1 rounded-xl self-start sm:self-auto">
          <button
            onClick={() => setChartType("temperature")}
            className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg text-xs font-bold font-sans transition-all ${
              chartType === "temperature"
                ? "bg-white text-blue-600 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <WeatherIcon name="Thermometer" className="h-3.5 w-3.5" />
            <span>Temperature (°C)</span>
          </button>
          <button
            onClick={() => setChartType("precipitation")}
            className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg text-xs font-bold font-sans transition-all ${
              chartType === "precipitation"
                ? "bg-white text-blue-600 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <WeatherIcon name="Droplets" className="h-3.5 w-3.5" />
            <span>Precipitation (%)</span>
          </button>
        </div>
      </div>

      <div className="h-[320px] w-full" id="analytics-chart-container">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === "temperature" ? (
            <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis
                dataKey="hour"
                stroke="#94a3b8"
                fontSize={11}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#94a3b8"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                unit="°"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#ffffff",
                  borderRadius: "1rem",
                  borderColor: "#f1f5f9",
                  boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.05)",
                }}
                labelStyle={{ fontWeight: "bold", color: "#1e293b", fontFamily: "Inter, sans-serif" }}
                itemStyle={{ color: "#3b82f6", fontFamily: "Inter, sans-serif" }}
                formatter={(value: any) => [`${value}°C`, "Temperature"]}
              />
              <Line
                type="monotone"
                dataKey="temp"
                stroke="#3b82f6"
                strokeWidth={3}
                dot={false}
                activeDot={{ r: 6, strokeWidth: 0, fill: "#3b82f6" }}
              />
            </LineChart>
          ) : (
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis
                dataKey="hour"
                stroke="#94a3b8"
                fontSize={11}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#94a3b8"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                unit="%"
                domain={[0, 100]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#ffffff",
                  borderRadius: "1rem",
                  borderColor: "#f1f5f9",
                  boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.05)",
                }}
                labelStyle={{ fontWeight: "bold", color: "#1e293b", fontFamily: "Inter, sans-serif" }}
                itemStyle={{ color: "#0ea5e9", fontFamily: "Inter, sans-serif" }}
                formatter={(value: any) => [`${value}%`, "Precipitation Probability"]}
              />
              <Bar
                dataKey="precipitation"
                fill="#0ea5e9"
                radius={[6, 6, 0, 0]}
                maxBarSize={30}
              />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}
