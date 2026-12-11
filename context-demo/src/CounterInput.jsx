import { useContext } from "react"
import { CounterContext } from "./CounterContext"

export function CounterInput() {
  const { setCount } = useContext(CounterContext)

  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>Incrémenter</button>
      <button onClick={() => setCount(c => c - 1)}>Décrémenter</button>
    </>
  )
}