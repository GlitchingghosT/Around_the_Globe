import "./App.css";
import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";
import Homepage from "./pages/Homepage";
import CountryDetails from "./pages/CountryDetails";
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/country/:name" element={<CountryDetails />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
