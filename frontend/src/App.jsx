import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import NewSale from "./pages/NewSale.jsx";
import Reports from "./pages/Reports.jsx";
import CloseShift from "./pages/CloseShift.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/sale" element={<NewSale />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/close-shift" element={<CloseShift />} />
    </Routes>
  );
}

export default App;
