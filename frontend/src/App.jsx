import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage.jsx';
import MarketPage from './pages/MarketPage.jsx';
import ChatPage from './pages/ChatPage.jsx';
import ProductDetailPage from './pages/ProductDetailPage.jsx';
import SignInPage from './pages/SignInPage.jsx';
import SignUpPage from './pages/SignUpPage.jsx';
import HelpPage from './pages/HelpPage.jsx';

// Main App Component with Routing
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/marketplace" element={<MarketPage />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/product-detail" element={<ProductDetailPage />} />
        <Route path="/signin" element={<SignInPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/help" element={<HelpPage />} />
      </Routes>
    </Router>
  );
}
