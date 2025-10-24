import create from 'zustand'

// Minimal auth store to avoid runtime errors in components that import useAuthStore.
// You may expand this to persist tokens, call APIs, etc.
const useAuthStore = create((set) => ({
  user: null,
  setUser: (u) => set({ user: u }),
  logout: () => {
    // clear user and token storage (localStorage used as an example)
    try {
      localStorage.removeItem('token')
    } catch (e) {
      // ignore in environments without localStorage
    }
    set({ user: null })
  },
}))

export default useAuthStore
