import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Welcome from "./pages/welcome";
import Home from "./pages/Home";
import DietPlans from "./pages/DietPlans";
import Remedies from "./pages/Remedies";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Signup from "./pages/signup";

function App() {
  const location = useLocation();

  // Pages where we hide Navbar/Footer
  const hideLayout =
    location.pathname === "/" ||
    location.pathname === "/login" ||
    location.pathname === "/signup";

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {!hideLayout && <Navbar />}

      <main className="flex-grow container mx-auto px-4 py-6">
        <Routes>
          {/* Entry */}
          <Route path="/" element={<Welcome />} />

          {/* Auth */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Main App */}
          <Route path="/home" element={<Home />} />
          <Route path="/diet-plans" element={<DietPlans />} />
          <Route path="/remedies" element={<Remedies />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      {!hideLayout && <Footer />}
    </div>
  );
}

export default App;
