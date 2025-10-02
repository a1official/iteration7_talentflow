import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './styles/global.css'

async function initializeApp() {
  if (typeof document === 'undefined') return
  
  const rootEl = document.getElementById('root')
  if (!rootEl) throw new Error("Root element with id 'root' not found")
  
  // Show loading indicator
  rootEl.innerHTML = `
    <div style="
      display: flex; 
      justify-content: center; 
      align-items: center; 
      height: 100vh; 
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      background: linear-gradient(180deg, #f9faff 0%, #f8f9fa 35%, #ffffff 100%);
    ">
      <div style="text-align: center;">
        <div style="
          width: 40px; 
          height: 40px; 
          border: 3px solid #667eea; 
          border-top: 3px solid transparent; 
          border-radius: 50%; 
          animation: spin 1s linear infinite; 
          margin: 0 auto 16px;
        "></div>
        <div style="color: #667eea; font-size: 18px; font-weight: 600;">
          Initializing TalentFlow...
        </div>
        <div style="color: #6c757d; font-size: 14px; margin-top: 8px;">
          Setting up mock data and services
        </div>
      </div>
      <style>
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      </style>
    </div>
  `
  
  try {
    console.log('🔧 Starting MSW...')
    
    // Start MSW and wait for it to be ready
    const { worker } = await import('./mocks/browser.jsx')
    
    if (!worker) {
      throw new Error('MSW worker not found')
    }

    await worker.start({ 
      onUnhandledRequest: 'bypass',
      serviceWorker: {
        url: '/mockServiceWorker.js'
      }
    })
    
    console.log('✅ MSW started successfully')
    
    // Wait a bit more for seed data to be ready
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Verify seed data is available
    try {
      const response = await fetch('/api/jobs?page=1&pageSize=5')
      const data = await response.json()
      console.log('🌱 Seed data verified:', data.items?.length || 0, 'jobs found')
      
      if (!data.items || data.items.length === 0) {
        console.warn('⚠️ No seed data found, but continuing anyway')
      }
    } catch (err) {
      console.error('❌ Seed data verification failed:', err)
    }
    
    // Now render the React app
    console.log('🚀 Rendering React app...')
    
    const { createRoot } = await import('react-dom/client')
    const React = await import('react')
    const { BrowserRouter } = await import('react-router-dom')
    const App = (await import('./App')).default
    
    createRoot(rootEl).render(
      React.createElement(React.StrictMode, null,
        React.createElement(BrowserRouter, null,
          React.createElement(App)
        )
      )
    )
    
    console.log('✅ TalentFlow initialized successfully')
    
  } catch (error) {
    console.error('❌ Failed to initialize TalentFlow:', error)
    
    // Show error message
    rootEl.innerHTML = `
      <div style="
        display: flex; 
        justify-content: center; 
        align-items: center; 
        height: 100vh; 
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        background: linear-gradient(180deg, #f9faff 0%, #f8f9fa 35%, #ffffff 100%);
      ">
        <div style="text-align: center; max-width: 400px; padding: 20px;">
          <div style="color: #dc3545; font-size: 18px; font-weight: 600; margin-bottom: 12px;">
            Failed to Initialize
          </div>
          <div style="color: #6c757d; font-size: 14px; margin-bottom: 16px;">
            ${error.message}
          </div>
          <button onclick="window.location.reload()" style="
            background: #667eea; 
            color: white; 
            border: none; 
            padding: 8px 16px; 
            border-radius: 4px; 
            cursor: pointer;
            font-size: 14px;
          ">
            Retry
          </button>
        </div>
      </div>
    `
  }
}

// Initialize the app
initializeApp()