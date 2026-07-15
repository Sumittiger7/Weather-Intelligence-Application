import React from "react";
import { WeatherData } from "../types";
import { getRecommendations } from "../utils";
import WeatherIcon from "./WeatherIcon";

interface RecommendationEngineProps {
  weatherData: WeatherData;
}

export default function RecommendationEngine({ weatherData }: RecommendationEngineProps) {
  const recommendations = getRecommendations(weatherData);

  return (
    <div className="w-full bg-white rounded-3xl border border-slate-100 p-6 shadow-sm" id="recommendations-section">
      <h3 className="text-sm font-bold font-sans uppercase tracking-widest text-slate-400 mb-6 flex items-center space-x-2">
        <WeatherIcon name="Sparkles" className="h-4 w-4 text-indigo-500 animate-pulse" />
        <span>Weather Intelligence Insights</span>
      </h3>

      {recommendations.length === 0 ? (
        <div className="text-center p-8 bg-slate-50 rounded-2xl border border-slate-100">
          <p className="text-slate-500 text-sm font-medium font-sans">
            No specific recommendations for today. Weather conditions are quiet and stable.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="recommendation-cards-container">
          {recommendations.map((rec) => {
            // Style maps based on category
            const isWarning = rec.type === "warning";
            const isSuccess = rec.type === "success";

            const cardBg = isWarning
              ? "bg-rose-50/50 border-rose-100/70"
              : isSuccess
              ? "bg-emerald-50/50 border-emerald-100/70"
              : "bg-sky-50/40 border-sky-100/70";

            const iconBg = isWarning
              ? "bg-rose-100 text-rose-600"
              : isSuccess
              ? "bg-emerald-100 text-emerald-600"
              : "bg-sky-100 text-sky-600";

            const titleColor = isWarning
              ? "text-rose-900"
              : isSuccess
              ? "text-emerald-900"
              : "text-sky-950";

            const bodyColor = isWarning
              ? "text-rose-700"
              : isSuccess
              ? "text-emerald-700"
              : "text-sky-800";

            return (
              <div
                key={rec.id}
                className={`flex items-start space-x-4 p-5 rounded-2xl border transition-all duration-300 hover:shadow-xs ${cardBg}`}
              >
                <div className={`p-2.5 rounded-xl shrink-0 ${iconBg}`}>
                  <WeatherIcon name={rec.iconName} className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className={`text-sm font-bold font-sans leading-none ${titleColor}`}>
                    {rec.title}
                  </h4>
                  <p className={`text-xs leading-relaxed font-sans ${bodyColor}`}>
                    {rec.message}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
