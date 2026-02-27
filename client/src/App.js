import { BrowserRouter, Routes, Route } from "react-router-dom";
import Auth from "./pages/Auth";
import Home from "./pages/Home";
import Donate from "./pages/Donate";
import NeedFood from "./pages/NeedFood";
import ExtraFood from "./pages/ExtraFood";
import Volunteer from "./pages/Volunteer";



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Auth />} />
        <Route path="/home" element={<Home />} />
        <Route path="/donate" element={<Donate />} />
        <Route path="/need-food" element={<NeedFood />} />
        <Route path="/extra-food" element={<ExtraFood />} />
        <Route path="/volunteer" element={<Volunteer />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;





