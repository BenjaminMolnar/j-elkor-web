import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import ScrollToTop from './components/ScrollToTop.tsx'
import { BrowserRouter } from 'react-router-dom'

const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Stránky sú pri builde predrenderované (scripts/prerender.mjs) a div #root
// nesie cestu, pre ktorú HTML vzniklo. Ak sedí s adresou, React existujúce
// HTML len "oživí" (hydrate). Inak (napr. neznáma adresa, kde Cloudflare
// vráti index.html s úvodnou stránkou) obsah zahodí a vykreslí stránku nanovo.
if (container.dataset.prerendered === window.location.pathname) {
  hydrateRoot(container, app)
} else {
  container.textContent = ''
  createRoot(container).render(app)
}
