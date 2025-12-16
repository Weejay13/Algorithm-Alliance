import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// EXAM CONCEPT: Virtual DOM
// React uses a Virtual DOM to optimize rendering. Instead of manipulating the browser's DOM directly for every change,
// React updates a virtual representation in memory, compares it with the previous version (diffing),
// and only updates the necessary parts of the real DOM (reconciliation).
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
