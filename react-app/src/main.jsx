import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

export function mount(el) {
  const root = ReactDOM.createRoot(el)
  root.render(<App />)
}

// 開發模式下直接掛載
if (import.meta.env.DEV && !window.singleSpaNavigate) {
  const root = ReactDOM.createRoot(document.getElementById('root'));
  root.render(<App />);
}
