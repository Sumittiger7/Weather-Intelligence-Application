import { City, WeatherData } from "./types";

export interface WeatherConditionInfo {
  label: string;
  iconName: string;
  bgGradient: string;
  themeColor: string;
  iconColor: string;
}

export function getWeatherCondition(code: number, isDay: number = 1): WeatherConditionInfo {
  // WMO Weather interpretation codes (WW)
  // https://open-meteo.com/en/docs
  switch (code) {
    case 0: // Clear sky
      return {
        label: "Clear Sky",
        iconName: isDay ? "Sun" : "Moon",
        bgGradient: isDay 
          ? "from-amber-400 to-orange-500 text-white" 
          : "from-slate-900 to-indigo-950 text-white",
        themeColor: "amber",
        iconColor: isDay ? "text-amber-400" : "text-indigo-200",
      };
    case 1: // Mainly clear
    case 2: // Partly cloudy
      return {
        label: code === 1 ? "Mainly Clear" : "Partly Cloudy",
        iconName: isDay ? "CloudSun" : "CloudMoon",
        bgGradient: isDay 
          ? "from-sky-400 to-blue-500 text-white" 
          : "from-slate-800 to-slate-950 text-white",
        themeColor: "sky",
        iconColor: isDay ? "text-sky-300" : "text-slate-300",
      };
    case 3: // Overcast
      return {
        label: "Overcast",
        iconName: "Cloud",
        bgGradient: "from-slate-400 to-slate-600 text-white",
        themeColor: "slate",
        iconColor: "text-slate-300",
      };
    case 45: // Fog
    case 48: // Depositing rime fog
      return {
        label: code === 45 ? "Fog" : "Rime Fog",
        iconName: "CloudFog",
        bgGradient: "from-zinc-400 to-zinc-500 text-white",
        themeColor: "zinc",
        iconColor: "text-zinc-200",
      };
    case 51: // Drizzle: Light
    case 53: // Drizzle: Moderate
    case 55: // Drizzle: Dense intensity
      return {
        label: "Drizzle",
        iconName: "CloudDrizzle",
        bgGradient: "from-teal-500 to-cyan-600 text-white",
        themeColor: "teal",
        iconColor: "text-teal-200",
      };
    case 56: // Freezing Drizzle: Light
    case 57: // Freezing Drizzle: Dense
    case 66: // Freezing Rain: Light
    case 67: // Freezing Rain: Heavy
      return {
        label: "Freezing Rain",
        iconName: "CloudSnow",
        bgGradient: "from-blue-600 to-indigo-700 text-white",
        themeColor: "blue",
        iconColor: "text-blue-100",
      };
    case 61: // Rain: Slight
    case 63: // Rain: Moderate
      return {
        label: "Rain",
        iconName: "CloudRain",
        bgGradient: "from-blue-400 to-blue-600 text-white",
        themeColor: "blue",
        iconColor: "text-blue-200",
      };
    case 65: // Rain: Heavy intensity
    case 80: // Rain showers: Slight
    case 81: // Rain showers: Moderate
    case 82: // Rain showers: Violent
      return {
        label: "Heavy Rain",
        iconName: "CloudRainWind",
        bgGradient: "from-blue-600 to-indigo-800 text-white",
        themeColor: "indigo",
        iconColor: "text-indigo-200",
      };
    case 71: // Snow fall: Slight
    case 73: // Snow fall: Moderate
    case 75: // Snow fall: Heavy intensity
    case 77: // Snow grains
    case 85: // Snow showers: Slight
    case 86: // Snow showers: Heavy
      return {
        label: "Snowfall",
        iconName: "Snowflake",
        bgGradient: "from-cyan-500 to-blue-500 text-white",
        themeColor: "cyan",
        iconColor: "text-cyan-100",
      };
    case 95: // Thunderstorm: Slight or moderate
    case 96: // Thunderstorm with slight hail
    case 99: // Thunderstorm with heavy hail
      return {
        label: "Thunderstorm",
        iconName: "CloudLightning",
        bgGradient: "from-violet-700 to-slate-900 text-white",
        themeColor: "violet",
        iconColor: "text-violet-300",
      };
    default:
      return {
        label: "Unknown Weather",
        iconName: "CloudQuestion",
        bgGradient: "from-gray-500 to-gray-700 text-white",
        themeColor: "gray",
        iconColor: "text-gray-300",
      };
  }
}

export interface Recommendation {
  id: string;
  type: "warning" | "info" | "success";
  title: string;
  message: string;
  iconName: string;
}

export function getRecommendations(data: WeatherData): Recommendation[] {
  const recommendations: Recommendation[] = [];
  const current = data.current;
  const daily = data.daily;
  const hourly = data.hourly;

  // 1. Heavy rain/precipitation alert
  const willRainToday = current.precipitation > 0 || daily.precipitation_sum[0] > 5;
  const maxRainProb = daily.precipitation_probability_max[0];

  if (willRainToday || maxRainProb > 60) {
    recommendations.push({
      id: "rain",
      type: "warning",
      title: "Umbrella Recommended",
      message: current.precipitation > 0
        ? "Heavy rain expected this afternoon—bring an umbrella!"
        : `High chance of rain today (${maxRainProb}%). Keep a raincoat or umbrella handy!`,
      iconName: "Umbrella",
    });
  }

  // 2. High UV Index Alert
  const maxUV = daily.uv_index_max[0];
  if (maxUV >= 6) {
    recommendations.push({
      id: "uv",
      type: "warning",
      title: "High UV Radiation",
      message: `UV Index is forecast to peak at ${maxUV.toFixed(1)} today. Don't forget sunscreen (SPF 30+) and sunglasses!`,
      iconName: "Sun",
    });
  } else if (maxUV >= 3 && maxUV < 6) {
    recommendations.push({
      id: "uv_moderate",
      type: "info",
      title: "Moderate UV Index",
      message: `UV Index will be moderate (${maxUV.toFixed(1)}). Wear some sunscreen if you are outdoors for longer periods.`,
      iconName: "SunDim",
    });
  }

  // 3. Extreme Temperatures (Cold / Heat)
  const temp = current.temperature_2m;
  if (temp <= 5) {
    recommendations.push({
      id: "temperature_cold",
      type: "warning",
      title: "Freezing Conditions",
      message: `Brrr! Current temperature is ${temp.toFixed(1)}°C. Wear heavy layers, a hat, and gloves if going outside.`,
      iconName: "ThermometerSnowflake",
    });
  } else if (temp >= 30) {
    recommendations.push({
      id: "temperature_hot",
      type: "warning",
      title: "Extreme Heat Alert",
      message: `Hot conditions detected (${temp.toFixed(1)}°C). Stay hydrated, wear light clothing, and limit strenuous outdoor tasks.`,
      iconName: "Flame",
    });
  }

  // 4. Windy Conditions
  const wind = current.wind_speed_10m;
  if (wind >= 25) {
    recommendations.push({
      id: "windy",
      type: "warning",
      title: "High Wind Alert",
      message: `Strong gusts up to ${wind.toFixed(1)} km/h detected. Secure loose outdoor furniture or decor.`,
      iconName: "Wind",
    });
  }

  // 5. Perfect Outdoor activity rating
  const hasGoodTemp = temp >= 16 && temp <= 25;
  const hasNoRain = current.precipitation === 0 && daily.precipitation_sum[0] < 1;
  const hasLightWind = wind < 15;

  if (hasGoodTemp && hasNoRain && hasLightWind) {
    recommendations.push({
      id: "outdoor_activity",
      type: "success",
      title: "Ideal Outdoor Conditions",
      message: `Perfect conditions for outdoor activities! Pleasant temperature (${temp.toFixed(1)}°C) and calm breezes.`,
      iconName: "Sparkles",
    });
  } else if (hasGoodTemp && hasNoRain) {
    recommendations.push({
      id: "outdoor_fair",
      type: "success",
      title: "Good Weather for Walks",
      message: "The air is clear and temperatures are quite pleasant. Great time for a quick stroll or park visit.",
      iconName: "Footprints",
    });
  }

  // 6. Humidity/Comfort checks
  const humidity = current.relative_humidity_2m;
  if (humidity >= 85 && temp >= 24) {
    recommendations.push({
      id: "humidity_muggy",
      type: "info",
      title: "Humid & Muggy",
      message: `High relative humidity (${humidity}%) makes the air feel sticky. Keep cool in well-ventilated or air-conditioned spaces.`,
      iconName: "Droplets",
    });
  }

  return recommendations;
}

export function formatDayOfWeek(dateString: string): string {
  const date = new Date(dateString);
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  return days[date.getDay()];
}

export function getShortDayName(dateString: string): string {
  const date = new Date(dateString);
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return days[date.getDay()];
}
