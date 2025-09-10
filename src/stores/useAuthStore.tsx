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

  login: (email: string, password: string) => Promise<void>
  logout: () => void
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
    user: {id: 'u_123', email, name: 'test user'},
    token: `${email}-token-xddd`,
  }
}

export const useAuthStore = create<AuthState>()(
  persist(
    immer((set) => ({
      user: null,
      token: null,

      login: async (email, password) => {
        try {
          const {user, token} = await fakeApiLogin(email, password)
          window.token = `Bearer ${token}`;
          set((s) => {
            s.user = user
            s.token = token
          })
        } catch (err) {
          set((s) => {
            s.user = null
            s.token = null
          })
          throw err
        }
      },

      logout: () => {
        window.token = '';
        set((s) => {
          s.user = null
          s.token = null
        })
      },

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

export const useLogin = () => useAuthStore((s) => s.login)
export const useLogout = () => useAuthStore((s) => s.logout)
export const useIsAuthenticated = () => useAuthStore((s) => !!s.token)
export const useUser = () => useAuthStore((s) => s.user)
