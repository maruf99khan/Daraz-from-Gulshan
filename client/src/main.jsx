import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
import axios from 'axios'

// Set base URL for API requests
// In development, this relies on the proxy (vite.config.js) if VITE_SERVER_URL is not set
// In production, set VITE_SERVER_URL to your deployed backend URL (e.g., on Render)
axios.defaults.baseURL = import.meta.env.VITE_SERVER_URL || '';


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<App />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
)
