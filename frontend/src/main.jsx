import React from 'react'
import ReactDOM from 'react-dom/client'
import * as Sentry from '@sentry/react'
import App from './App.jsx'
import './index.css'

// Initialise Sentry only when a DSN is configured.
// In local dev without VITE_SENTRY_DSN the app runs normally with no monitoring.
if (import.meta.env.VITE_SENTRY_DSN) {
  Sentry.init({
    dsn: import.meta.env.VITE_SENTRY_DSN,
    environment: import.meta.env.MODE,                // 'development' | 'production'
    integrations: [
      Sentry.browserTracingIntegration(),             // page-load + navigation spans
      Sentry.replayIntegration({                      // session replay on errors
        maskAllText:    false,
        blockAllMedia:  false,
      }),
    ],
    // Capture 10% of page-load traces in production to stay within free quota.
    tracesSampleRate:           import.meta.env.PROD ? 0.1 : 1.0,
    // Always replay sessions where an error occurred; sample 1% of all others.
    replaysOnErrorSampleRate:   1.0,
    replaysSessionSampleRate:   0.01,
  })
}

// Minimal full-page fallback shown when the React tree crashes.
function ErrorFallback({ error, resetError }) {
  return (
    <div style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      fontFamily: 'Outfit, system-ui, sans-serif', padding: '2rem', textAlign: 'center',
      background: '#FAFCFE',
    }}>
      <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#22314C', marginBottom: '0.5rem' }}>
        Something went wrong
      </h1>
      <p style={{ color: '#475569', marginBottom: '1.5rem', maxWidth: '420px' }}>
        We&apos;ve been notified and will look into it. Try refreshing — if the problem
        persists, contact us at{' '}
        <a href="mailto:info@unifiedbiconsultancy.com" style={{ color: '#2457A6' }}>
          info@unifiedbiconsultancy.com
        </a>.
      </p>
      <button
        onClick={resetError}
        style={{
          padding: '0.625rem 1.5rem', background: '#22314C', color: '#fff',
          border: 'none', borderRadius: '0.5rem', cursor: 'pointer',
          fontWeight: 600, fontSize: '0.875rem',
        }}
      >
        Try again
      </button>
      {import.meta.env.DEV && error && (
        <pre style={{
          marginTop: '1.5rem', padding: '1rem', background: '#FEF2F2',
          border: '1px solid #FCA5A5', borderRadius: '0.5rem',
          fontSize: '0.75rem', color: '#991B1B', maxWidth: '600px',
          textAlign: 'left', whiteSpace: 'pre-wrap', wordBreak: 'break-word',
        }}>
          {error.message}
        </pre>
      )}
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Sentry.ErrorBoundary fallback={ErrorFallback}>
      <App />
    </Sentry.ErrorBoundary>
  </React.StrictMode>,
)
