// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { CategoryProvider } from './context/CategoriesContext.jsx'
import { ToursProvider } from './context/ToursContext.jsx'

createRoot(document.getElementById('root')).render(
   <CategoryProvider>
      <ToursProvider>
        <App />
      </ToursProvider>
    </CategoryProvider>
)
