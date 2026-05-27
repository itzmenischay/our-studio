import React from 'react';
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { StrictMode } from 'react';
import App from './App.jsx';
import './index.css';

// Import all of your page components
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Portfolio from './pages/Portfolio.jsx';
import Services from './pages/Services.jsx';
import Contact from './pages/Contact.jsx';
import Estimate from './pages/Estimate.jsx';

const router = createBrowserRouter([
  {
    path: "/", element: <App/>, children: [
      {
        index: true, element: <Home />
      },
      {
        path: "about", element: <About />
      },
      {
        path: "portfolio", element: <Portfolio />
      },
      {
        path: "services", element: <Services />
      },
      {
        path: "contact", element: <Contact />
      },
      {
        path: "estimate", element: <Estimate />
      }
    ]

  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
