import StatefulComponent from "./components/StatefulComponent";
import StatelessComponent from "./components/StatelessComponent";

function App() {
  return (
    <div>
      <h1>React Components Project</h1>

      <StatefulComponent />

      <StatelessComponent text="This is a stateless component using props." />

      {/* <ClassComponent /> */}
    </div>
  );
}

export default App;