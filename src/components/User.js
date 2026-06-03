import { useState } from "react";
const User = ({ name }) => {
  const [count] = useState(0);
  const [count1] = useState(1);
  return (
    <div className="user-card">
      <h1>{count}</h1>
      <h1>{count1}</h1>
      <button onClick={() => {}}>Increase Count</button>
      <h1>{name}</h1>
      <h2>Nagpur</h2>
      <h3>swarajraomahajan@gmail.com</h3>
    </div>
  );
};

export default User;
