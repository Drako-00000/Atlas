import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import Navbar from './Universal/navbar';
import Footer from './Universal/footer';
import NotFound from './Universal/notFound';
import ScrollToTop from './Universal/scrollTop';
import Hero from './Pages/home_page/hero';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <Navbar />
    <ScrollToTop />
    <Routes>
      <Route path="/*" element={<App />} />
      <Route path="/home" element={<Hero />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    <Footer />
  </BrowserRouter>
);


reportWebVitals();
