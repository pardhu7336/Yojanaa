import create from 'zustand'

// Simple config store that exposes runtime config like backendUrl.
// Reads from Vite env var VITE_BACKEND_URL or falls back to localhost:5000.
const useConfigStore = create(() => ({
  backendUrl: import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000',
}))

export default useConfigStore
