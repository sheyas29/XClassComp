import { Component } from 'react';

class CounterApp extends Component {
  constructor(props) {
    super(props);
    // Initialize the state with count set to 0
    this.state = {
      count: 0,
    };
  }

  // Method to handle incrementing the count
  handleIncrement = () => {
    this.setState((prevState) => ({
      count: prevState.count + 1,
    }));
  };

  // Method to handle decrementing the count
  handleDecrement = () => {
    this.setState((prevState) => ({
      count: prevState.count - 1,
    }));
  };

  render() {
    return (
      <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
        <h1>Counter App</h1>
        {/* Strictly formatted text as required: "Count: valueOfCount" */}
        <p>Count: {this.state.count}</p>

        {/* Buttons using exact text and button elements */}
        <button onClick={this.handleIncrement}>Increment</button>
        <button onClick={this.handleDecrement}>Decrement</button>
      </div>
    );
  }
}

export default CounterApp;
