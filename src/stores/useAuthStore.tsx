import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'

export type AuthUser = {
  id: string
  email: string
  name: string
}

type AuthState = {
  user: AuthUser | null
  token: string | null
  error: string | null

  login: (email: string, password: string) => Promise<void>
  logout: () => void
  setUser: (user: AuthUser | null) => void
  setToken: (token: string | null) => void
}

async function fakeApiLogin(email: string, password: string): Promise<{ user: AuthUser; token: string }> {
  await new Promise((r) => setTimeout(r, 700))

  if (!email || !password) {
    throw new Error('Email and password are required')
  }
  if (password !== 'test1234') {
    throw new Error('Invalid credentials')
  }

  return {
    user: {id: 'u_123', email, name: 'Ada Lovelace'},
    token: 'mock-jwt-token-abc123',
  }
}

export const useAuthStore = create<AuthState>()(
  persist(
    immer((set) => ({
      user: null,
      token: null,
      error: null,

      login: async (email, password) => {
        set((s) => {
          s.error = null
        })
        try {
          const {user, token} = await fakeApiLogin(email, password)
          set((s) => {
            s.user = user
            s.token = token
            s.error = null
          })
        } catch (err) {
          const message = err instanceof Error ? err.message : 'Login failed'
          set((s) => {
            s.error = message
            s.user = null
            s.token = null
          })
          throw err
        }
      },

      logout: () => {
        set((s) => {
          s.user = null
          s.token = null
          s.error = null
        })
      },

      setUser: (user) =>
        set((s) => {
          s.user = user
        }),

      setToken: (token) =>
        set((s) => {
          s.token = token
        }),
    })),
    {
      name: 'auth-store',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        token: state.token,
      }),
    }
  )
)

export const selectUser = (s: AuthState) => s.user
export const selectError = (s: AuthState) => s.error
export const selectIsAuthenticated = (s: AuthState) => !!s.token
export const selectLogout = (s: AuthState) => s.logout
