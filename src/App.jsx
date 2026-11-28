
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Dashboard from "./components/Dashboard";
import DisasterMap from "./components/DisasterMap";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Dashboard />
        <DisasterMap />
      </main>
    </>
  );
}

export default App;
