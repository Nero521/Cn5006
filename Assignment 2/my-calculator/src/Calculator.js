import React, { useState } from "react";
import "./App.css";
import "./Calculator.css";
import Button from "./Button";
import myPic from "./me.jpg";

function Calculator() {
 

  const [text1, setText] = useState("");

 
  const [showImage, setShowImage] = useState(false);

  const handleClick = (e) => {
    const { value } = e.target;

    if (value === "C") {
    
      setText("");
      setShowImage(false); 
    } else if (value === "CE") {
      
      setText((prev) => prev.slice(0, -1));
    } else if (value === "=") {
  
      try {
        const result = eval(text1); 
        setText(String(result));
      } catch (err) {
        setText("Error");
      }
    } else if (value === "square") {
    

      const num = parseFloat(text1);
      if (!isNaN(num)) {
        const sq = num * num;
        setText(String(sq));
      } else {
        setText("NaN"); 
      }
    } else if (value === "show me") {
     
      setShowImage(true);
    } else {
      
      setText(text1 + value);
    }
  };

  return (
    <div className="Calculator">
      
      <div className="screen-row">
        <input type="text" readOnly value={text1} />
      </div>


      <div>
        <Button label="(" ClickHandle={handleClick} />
        <Button label="CE" ClickHandle={handleClick} />
        <Button label=")" ClickHandle={handleClick} />
        <Button label="C" ClickHandle={handleClick} />
      </div>

 
      <div>
        <Button label="1" ClickHandle={handleClick} />
        <Button label="2" ClickHandle={handleClick} />
        <Button label="3" ClickHandle={handleClick} />
        <Button label="+" ClickHandle={handleClick} />
      </div>

     
      <div>
        <Button label="4" ClickHandle={handleClick} />
        <Button label="5" ClickHandle={handleClick} />
        <Button label="6" ClickHandle={handleClick} />
        <Button label="-" ClickHandle={handleClick} />
      </div>

 
      <div>
        <Button label="7" ClickHandle={handleClick} />
        <Button label="8" ClickHandle={handleClick} />
        <Button label="9" ClickHandle={handleClick} />
        <Button label="*" ClickHandle={handleClick} />
      </div>


      <div>
        <Button label="." ClickHandle={handleClick} />
        <Button label="0" ClickHandle={handleClick} />
        <Button label="=" ClickHandle={handleClick} />
        <Button label="/" ClickHandle={handleClick} />
      </div>

     
      <div>
        <Button label="square" ClickHandle={handleClick} />
        <Button label="show me" ClickHandle={handleClick} />
        
        
      </div>

     
     {showImage && (
  <div className="image-row">
  <img src={myPic} alt="Me" className="my-photo" />

  </div>
)}
    </div>
  );
}

export default Calculator;
