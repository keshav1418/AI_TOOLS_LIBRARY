import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

/* Components */
import Navbar from "./components/navbar";
import Footer from "./foot/Footer";

/* Pages */
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import CategoriesBar from "./pages/categoriesbar";
import AItutorials from "./pages/AItutorials";
import Resources from "./pages/Resources";
import Community from "./pages/Community";


/* Bootstrap */
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function App() {
  return (
    <Router>
      {/* Navigation */}
      <Navbar />

      {/* Page Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/categoriesbar" element={<CategoriesBar />} />
        <Route path="/AItutorials" element={<AItutorials />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/community" element={<Community />} />
      
      </Routes>

      {/* Footer */}
      <Footer />
    </Router>
  );
}

export default App;
