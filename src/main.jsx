import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { GlobalContext } from './context/GlobalContext.jsx'
import App from './App.jsx'
import './index.css'
import { CookiesProvider } from 'react-cookie'

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
      <CookiesProvider>
        <GlobalContext>
          <App />
        </GlobalContext>
      </CookiesProvider>
    </BrowserRouter>
)
