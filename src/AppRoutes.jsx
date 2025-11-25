// src/AppRoutes.jsx
import { Routes, Route } from 'react-router-dom';
import App from './App.jsx';
import ServicesOverview from './components/ServicesOverview.jsx';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/services" element={<ServicesOverview />} />
    </Routes>
  );
}
