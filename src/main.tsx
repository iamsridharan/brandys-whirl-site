import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/playfair-display/index.css'
// real italic cut: without it every `italic` (eyebrows, <em> in headings) is a browser-faked slant
import '@fontsource-variable/playfair-display/wght-italic.css'
import '@fontsource/great-vibes/index.css'
import '@fontsource-variable/outfit/index.css'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
