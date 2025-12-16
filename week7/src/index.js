import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import WeatherMoodWidget from "./WeatherMoodWidget";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <h1 style={{ textAlign: "center", color: "#333" }}>🌤️ My Mood Weather Widget</h1>
    <div style={{ display: "flex", justifyContent: "center" }}>
      <WeatherMoodWidget weather="Sunny" />
      <WeatherMoodWidget weather="Rainy" />
      <WeatherMoodWidget weather="Cloudy" />
    </div>
  </React.StrictMode>
);
