import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { I18nProvider } from './i18n/I18nProvider.jsx';
import './styles/global.css';
import './styles/i18n.css';
import './styles/portfolio.css';

createRoot(document.getElementById('root')).render(<React.StrictMode><I18nProvider><App /></I18nProvider></React.StrictMode>);
