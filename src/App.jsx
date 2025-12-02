import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Dashboard from "./Pages/Dashboard";
import Stats from "./Pages/Stats";
import NotFound from "./Pages/NotFound";
import Health from "./Pages/Health"

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/code/:code" element={<Stats />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/health" element={<Health />} />

      </Routes>
    </Router>
  );
}

export default App;
