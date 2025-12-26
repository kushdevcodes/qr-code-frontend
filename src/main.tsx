import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { AuthProvider } from './context/AuthContext.tsx'
import 'leaflet/dist/leaflet.css';
import { HelmetProvider } from 'react-helmet-async'
import ChatbotWidget from './components/support/ChatbotWidget.tsx'
import { PostHogProvider } from 'posthog-js/react'

const options = {
  api_host: "https://us.i.posthog.com",
  defaults: '2025-11-30',
} as const

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PostHogProvider apiKey={"phc_nCDNLxMZPbxykpzMhZLHPPT5qX1zOy9r2maRuJo3v2G"} options={options}>
      <HelmetProvider>
        <AuthProvider>
          <App />
          {/* <ChatbotWidget /> */}
        </AuthProvider>
      </HelmetProvider>
    </PostHogProvider>
  </StrictMode>,
)
