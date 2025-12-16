import './App.css';
import React from 'react';
import sad from './sad.png';
import happy from './happy.png';

class ToggleMode extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      mode: "happy",
      pic: happy
    };

    this.Toggle_Mode = this.Toggle_Mode.bind(this);
  }

  Toggle_Mode() {
    this.setState((prevState) => {
      if (prevState.mode === "happy") {
        return { mode: "sad", pic: sad };
      } else {
        return { mode: "happy", pic: happy };
      }
    });
  }

  render() {
    return (
      <div
        style={{
          marginTop: "30px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center"
        }}
      >
        <h3>This is output of Task 2: {this.state.mode}</h3>

        <button
          onClick={this.Toggle_Mode}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "10px 16px",
            cursor: "pointer"
          }}
        >
          <img
            src={this.state.pic}
            alt=""
            style={{ width: "45px", height: "45px" }}
          />
        </button>
      </div>
    );
  }
}

export default ToggleMode;
