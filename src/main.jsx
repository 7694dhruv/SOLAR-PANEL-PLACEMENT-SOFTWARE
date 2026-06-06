import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// Clean up body margins so the 3D application takes up the full browser screen
const style = document.createElement('style');
style.innerHTML = `body { margin: 0; padding: 0; overflow: hidden; }`;
document.head.appendChild(style);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)