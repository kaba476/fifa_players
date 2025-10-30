import 'bootstrap/dist/css/bootstrap.min.css';
import PlayersList from "./PlayersList";

function App() {
  return (
    <div style={{ padding: "20px", backgroundColor: "#f0f0f0", minHeight: "100vh" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>FIFA Players</h1>
      <PlayersList />
    </div>
  );
}

export default App;
