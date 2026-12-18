import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { HashRouter } from 'react-router-dom'

const demoUsers = [
  { id: 1, email: 'shahzil@example.com', password: '1234', name: 'Shahzil Khan' },
  { id: 2, email: 'hammad@example.com', password: '1234', name: 'Hammad Khan' }
];

if (!localStorage.getItem('users')) {
  localStorage.setItem('users', JSON.stringify(demoUsers));
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>
);