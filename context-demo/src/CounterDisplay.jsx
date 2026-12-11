// import { useContext } from "react"
import { use } from "react"
import { CounterContext } from "./CounterContext"

export function CounterDisplay() {
  // const { count } = useContext(CounterContext)
  const { count } = use(CounterContext)
  return <div>{count}</div>
}