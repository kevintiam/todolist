import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./LoginPage/login";
import Register from "./LoginPage/register";
import "./App.css";
import Home from "./Dashboard/Home";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
