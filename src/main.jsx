
import { StrictMode } from 'react'
import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Header from './components/Header.jsx'
import Foter from './components/Foter.jsx'

createRoot(document.getElementById('root')).render(
 <>
  <Header />
    <App />
    <Foter />
 </>
  
)
