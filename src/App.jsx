import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import './styles/globals.css';

import { ThemeProvider } from './context/ThemeContext';
import Navbar       from './components/Navbar';
import Footer       from './components/Footer';
import About        from './pages/About';
import Projects     from './pages/Projects';
import Achievements from './pages/Achievements';
import Connect      from './pages/Connect';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/"             element={<Navigate to="/about" replace />} />
        <Route path="/about"        element={<About />} />
        <Route path="/projects"     element={<Projects />} />
        <Route path="/achievements" element={<Achievements />} />
        <Route path="/connect"      element={<Connect />} />
        {/* Legacy redirects so old links don't 404 */}
        <Route path="/skills"         element={<Navigate to="/about"        replace />} />
        <Route path="/hackathons"     element={<Navigate to="/achievements" replace />} />
        <Route path="/certifications" element={<Navigate to="/achievements" replace />} />
        <Route path="/experience"     element={<Navigate to="/achievements" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Navbar />
        <div className="page-content">
          <AnimatedRoutes />
          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}
