import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import UploadResume from "./pages/UploadResume";
import Dashboard from "./pages/Dashboard";
import Navbar from "./components/Navbar";
import Header from "./components/Header";

function App() {
  return (
    <BrowserRouter>
    <Header />
    <Navbar />
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/upload" element={<UploadResume />} />
      <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
      </BrowserRouter>
  );
}

export default App;