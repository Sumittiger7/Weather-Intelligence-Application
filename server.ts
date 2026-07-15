import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Body parsing middleware
  app.use(express.json());

  // API proxy routes
  const GEOCODING_API_BASE = process.env.GEOCODING_API_URL || "https://geocoding-api.open-meteo.com";
  const FORECAST_API_BASE = process.env.FORECAST_API_URL || "https://api.open-meteo.com";

  app.get("/api/geocoding", async (req, res) => {
    try {
      const { q } = req.query;
      if (!q) {
        return res.status(400).json({ error: "Missing query parameter 'q'" });
      }
      const url = `${GEOCODING_API_BASE}/v1/search?name=${encodeURIComponent(q as string)}&count=10&language=en&format=json`;
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Open-Meteo Geocoding API error: ${response.statusText}`);
      }
      const data = await response.json();
      res.json(data);
    } catch (err: any) {
      console.error("Geocoding proxy error:", err);
      res.status(500).json({ error: err.message || "Failed to fetch geocoding data" });
    }
  });

  app.get("/api/forecast", async (req, res) => {
    try {
      const { latitude, longitude } = req.query;
      if (!latitude || !longitude) {
        return res.status(400).json({ error: "Missing 'latitude' or 'longitude' query parameters" });
      }
      const url = `${FORECAST_API_BASE}/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,pressure_msl,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation_probability,precipitation,weather_code,wind_speed_10m,uv_index&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max&timezone=auto`;
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Open-Meteo Forecast API error: ${response.statusText}`);
      }
      const data = await response.json();
      res.json(data);
    } catch (err: any) {
      console.error("Forecast proxy error:", err);
      res.status(500).json({ error: err.message || "Failed to fetch forecast data" });
    }
  });

  // Vite middleware for development or serving built files in production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
