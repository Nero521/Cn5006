import React, { useState } from "react";

function HookControlledButtonState() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>Hook Controlled Button Example</h2>
      <button
        onClick={() => setCount(count + 1)}
        style={{
          padding: "10px 20px",
          fontSize: "18px",
          borderRadius: "10px",
          backgroundColor: "#ffeb3b",
          cursor: "pointer",
        }}
      >
        Clicked {count} times
      </button>
    </div>
  );
}

export default HookControlledButtonState;
