import React, { useState, useEffect } from "react";
import Sunny from "./Sunny.png";
import Rainy from "./Rainy.png";
import Cloudy from "./Cloudy.png";

function WeatherMoodWidget(props) {
  const [weatherPic, setWeatherPic] = useState(Sunny);
  const [count, setCount] = useState(0);

  // Change image dynamically when prop.weather changes
  useEffect(() => {
    if (props.weather === "Sunny") {
      setWeatherPic(Sunny);
    } else if (props.weather === "Rainy") {
      setWeatherPic(Rainy);
    } else if (props.weather === "Cloudy") {
      setWeatherPic(Cloudy);
    }
  }, [props.weather]);

  // Handle button click
  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <div
      style={{
        textAlign: "center",
        border: "2px solid #ccc",
        borderRadius: "15px",
        width: "200px",
        padding: "15px",
        margin: "15px",
        backgroundColor: "#f2f8ff",
        boxShadow: "2px 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      <h3>{props.weather} Mood</h3>
      <img
        src={weatherPic}
        alt={props.weather}
        style={{ width: "80px", height: "80px", marginBottom: "10px" }}
      />
      <p style={{ fontSize: "18px" }}>
        You clicked <b>{count}</b> times
      </p>
      <button
        onClick={handleClick}
        style={{
          padding: "8px 20px",
          borderRadius: "10px",
          backgroundColor: "#4caf50",
          color: "white",
          border: "none",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        {props.weather === "Sunny"
          ? "I love sunshine ☀️"
          : props.weather === "Rainy"
          ? "I enjoy rain 🌧️"
          : "I like clouds ☁️"}
      </button>
    </div>
  );
}

export default WeatherMoodWidget;
