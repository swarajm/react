import React from "react";

class UserClass extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
      count1: 2,
    };
  }
  render() {
    const { name } = this.props;
    const { count, count1 } = this.state;
    return (
      <div className="user-card">
        <h1>{count}</h1>
        <h1>{count1}</h1>
        <button
          onClick={() => {
            this.setState({
              count: this.state.count + 1,
            });
          }}
        >
          Increase Count
        </button>
        <h1>{name}</h1>
        <h2>Nagpur</h2>
        <h3>swarajraomahajan@gmail.com</h3>
      </div>
    );
  }
}

export default UserClass;
