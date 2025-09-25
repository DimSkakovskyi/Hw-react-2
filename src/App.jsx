import StatefulComponent from "./components/StatefulComponent";
import StatelessComponent from "./components/StatelessComponent";

const App = () => {
  return (
    <div>
      <h1>React Components Example</h1>
      <StatefulComponent />
      <StatelessComponent
        title="Stateless Component"
        description="I just display props."
      />
    </div>
  );
};

export default App;
