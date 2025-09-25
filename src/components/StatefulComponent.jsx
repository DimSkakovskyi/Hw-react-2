import { useState } from "react";

const StatefulComponent = () => {
  const [count, setCount] = useState(0);

  return (
    <div style={{ border: "3px solid", padding: "10px", margin: "10px" }}>
      <h2>Stateful Component</h2>
      <p>Current count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
    </div>
  );
};

export default StatefulComponent;
