import React, { useState, useEffect } from "react";
import Love from "./Love.png";
import Sad from "./Sad.png";
import Like from "./Like.png";

function EmojeeCounter(props) {
  console.log("pic is", props.pic);

  // Initialize image and count
  const [pic, setPic] = useState(Love);
  const [count, setCount] = useState(0);

  // Update image dynamically when props.pic changes
  useEffect(() => {
    console.log("function called with prop:", props.pic);

    if (props.pic === "Love") {
      setPic(Love);
    } else if (props.pic === "Like") {
      setPic(Like);
    } else if (props.pic === "sad" || props.pic === "Sad") {
      setPic(Sad);
    }
  }, [props.pic]);

  // Button click handler
  const ClickHandle = () => {
    setCount(count + 1);
  };

  return (
    <div className="App" style={{ textAlign: "center", margin: "10px" }}>
      <p style={{ fontSize: "18px", fontWeight: "bold" }}>{props.pic}</p>
      <button
        onClick={ClickHandle}
        style={{
          backgroundColor: "#e0f7fa",
          border: "2px solid #ccc",
          borderRadius: "10px",
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        {count}
        <br />
        <img
          src={pic}
          alt={props.pic}
          style={{
            width: "70px",
            height: "70px",
            display: "block",
            margin: "auto",
            marginTop: "10px",
          }}
        />
      </button>
    </div>
  );
}

export default EmojeeCounter;
