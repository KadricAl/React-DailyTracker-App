import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Statistics from "./pages/Statistics";
import SeeAll from "./pages/SeeAll";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/stats" element={<Statistics />} />
      <Route path="/all" element={<SeeAll />} />
    </Routes>
  );
}
