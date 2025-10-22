import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import "./i18n.js"
import i18n from "./i18n";

const saved = localStorage.getItem("lang");
if (saved) {
  i18n.changeLanguage(saved);
  document.documentElement.setAttribute("lang", saved);
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
