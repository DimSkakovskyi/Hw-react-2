const StatelessComponent = ({ title, description }) => {
  return (
    <div style={{ border: "3px solid", padding: "10px", margin: "10px" }}>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
};

export default StatelessComponent;
