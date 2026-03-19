import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Register } from "./pages/Register";
import { Login } from "./pages/Login";
import { Home } from "./pages/Home";
import { UpdateModul } from "./components/UpdateModul";

export default function App() {
  return (
  <>
  <BrowserRouter>
  <Routes>
    <Route path="/" element={<Register />} />
    <Route path="/login" element={<Login />} />
    <Route path="/home" element={<Home />} />
    <Route path="/update/:id" element={<UpdateModul />} />


  </Routes>
  </BrowserRouter>
  </>
  )
}