import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { PortfolioDataProvider } from './context/PortfolioContext.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PortfolioDataProvider>
      <App />
    </PortfolioDataProvider>
  </StrictMode>,
);
import './portfolio.css';
