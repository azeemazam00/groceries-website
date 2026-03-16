import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';
import ContactPage from './pages/ContactPage';
import AboutPage from './pages/AboutPage';
import LoginPage from './pages/LoginPage';
import { useState } from 'react';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Router>
      <div className="flex">
        {/* Navbar will always be visible */}
        <Navbar />

        <div className="flex-1 p-4">
          <Routes>
            {/* Redirect to login if not logged in */}
            {!isLoggedIn && (
              <Route path="*" element={<Navigate to="/login" replace />} />
            )}

            <Route path="/login" element={<LoginPage setIsLoggedIn={setIsLoggedIn} />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/products" element={<ProductPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/about" element={<AboutPage />} />

            {/* Default route to home if logged in */}
            {isLoggedIn && <Route path="/" element={<Navigate to="/home" replace />} />}
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
