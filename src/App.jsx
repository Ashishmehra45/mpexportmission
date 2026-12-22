import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import AboutMission from "./pages/AboutMission";
import Pillars from "./pages/Pillars";
import District from "./pages/Districts";
import MarketAccess from "./pages/MarketAccess";
import Infrastructure from "./pages/Infrastructure";
import Resource from "./pages/Resources";

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-white text-[#111827]">
        <Navbar />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutMission />} />
            <Route path="/pillars" element={<Pillars />} />
            {/* <Route path="/district" element={<District />} /> */}
            <Route path="/market-access" element={<MarketAccess />} />
            <Route path="/infrastructure" element={<Infrastructure />} />
            <Route
              path="/districts"
              element={<Navigate to="/district" replace />}
            />
            <Route
              path="/resources"
              element={<Navigate to="/resource" replace />}
            />

            {/* Agle pages banne par yahan add karte jaana */}
            {/* <Route path="/about" element={<AboutMission />} /> */}

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
