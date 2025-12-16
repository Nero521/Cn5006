import './App.css';
import React from 'react';

import like7 from './like7.png';
import Love from './Love.png';
import happy from './happy.png';

class FacebookEmojiCounter extends React.Component {
  constructor(props) {
    super(props);

    this.state = { number: 0 };
    this.increment = this.increment.bind(this);

    this.pic = null;

    if (this.props.type === "Like") this.pic = like7;
    else if (this.props.type === "Love") this.pic = Love;
    else if (this.props.type === "happy") this.pic = happy;
  }

  increment() {
    this.setState(prevState => ({
      number: prevState.number + 1
    }));
  }

  render() {
    return (
     <div
  style={{marginBottom: "20px",display: "flex",flexDirection: "column",alignItems: "center",
         justifyContent: "center", textAlign: "center"}}
>
  <h5>It is {this.state.number} {this.props.type}</h5>

  <button
    onClick={this.increment}
    style={{display: "flex",alignItems: "center",
      justifyContent: "center",gap: "10px",padding: "10px 16px",cursor: "pointer"
    }}
  >
    <img
      src={this.pic}
      alt=""
      style={{ width: "45px", height: "45px" }}
    />
    <b>{this.state.number}</b>
  </button>
</div>

    );
  }
}

export default FacebookEmojiCounter;
