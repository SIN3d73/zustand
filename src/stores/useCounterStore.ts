import { create } from 'zustand'

export type CounterState = {
  count: number
}

// Easiest possible zustand store.
// We keep only the state here and demonstrate setState from the component.
export const useCounterStore = create<CounterState>(() => ({
  count: 0,
}))
