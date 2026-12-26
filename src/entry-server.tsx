// Vstup pre prerender pri builde (npm run build). V prehliadači sa nepoužíva:
// scripts/prerender.mjs ním vyrenderuje HTML každej stránky do dist/.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.tsx'
import ScrollToTop from './components/ScrollToTop.tsx'

export { getAllPages, SITE_URL } from './data/pageMeta'

export function render(url: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <ScrollToTop />
        <App />
      </StaticRouter>
    </StrictMode>,
  )
}
