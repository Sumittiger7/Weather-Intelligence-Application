import React from "react";
import {
  Sun,
  Moon,
  CloudSun,
  CloudMoon,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudSnow,
  CloudRain,
  CloudRainWind,
  Snowflake,
  CloudLightning,
  Umbrella,
  SunDim,
  ThermometerSnowflake,
  Flame,
  Wind,
  Sparkles,
  Footprints,
  Droplets,
  Thermometer,
  Search,
  Loader2,
  AlertCircle,
  MapPin,
  ArrowDown,
  ArrowUp,
  Compass,
  Gauge
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<any>> = {
  Sun,
  Moon,
  CloudSun,
  CloudMoon,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudSnow,
  CloudRain,
  CloudRainWind,
  Snowflake,
  CloudLightning,
  Umbrella,
  SunDim,
  ThermometerSnowflake,
  Flame,
  Wind,
  Sparkles,
  Footprints,
  Droplets,
  Thermometer,
  Search,
  Loader2,
  AlertCircle,
  MapPin,
  ArrowDown,
  ArrowUp,
  Compass,
  Gauge
};

interface WeatherIconProps {
  name: string;
  className?: string;
}

export default function WeatherIcon({ name, className }: WeatherIconProps) {
  const IconComponent = iconMap[name] || Cloud;
  return <IconComponent className={className} />;
}
