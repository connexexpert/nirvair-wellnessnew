import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import HomepageWireframe from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ExpertsPage from './pages/ExpertsPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  return (
    <Router>
      <nav className="bg-white shadow px-6 py-4 flex justify-between sticky top-0 z-50">
        <div className="text-2xl font-bold text-green-700">Nirvair Wellness</div>
        <div className="space-x-6">
          <Link to="/" className="hover:text-green-700">Home</Link>
          <Link to="/about" className="hover:text-green-700">About</Link>
          <Link to="/services" className="hover:text-green-700">Services</Link>
          <Link to="/experts" className="hover:text-green-700">Experts</Link>
          <Link to="/contact" className="hover:text-green-700">Contact</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<HomepageWireframe />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/experts" element={<ExpertsPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </Router>
  );
}
