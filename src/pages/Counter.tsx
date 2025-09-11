import { useCounterStore } from '../stores/useCounterStore'

export default function Counter() {
  const count = useCounterStore((s) => s.count)

  const inc = () => useCounterStore.setState((s) => ({ count: s.count + 1 }))
  const dec = () => useCounterStore.setState((s) => ({ count: s.count - 1 }))
  const reset = () => useCounterStore.setState({ count: 0 })

  return (
    <section>
      <h1>Zustand setState example</h1>
      <p>Count: <strong>{count}</strong></p>
      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={dec}>-1</button>
        <button onClick={inc}>+1</button>
        <button onClick={reset}>Reset</button>
      </div>
    </section>
  )
}
