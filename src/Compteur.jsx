// import { useReducer } from "react"

// function reducer(state, action) {
//   switch (action.type) {
//     case "increment":
//       return state + 1
//     case "decrement":
//       return state - 1
//     case "reset":
//       return 0
//     default:
//       return state
//   }
// }

// export function Compteur() {
//   const [count, dispatch] = useReducer(reducer, 0)

//   return (
//     <>
//       <p>Valeur : {count}</p>
//       <button onClick={() => dispatch({ type: "increment" })}>+1</button>
//       <button onClick={() => dispatch({ type: "decrement" })}>-1</button>
//       <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
//     </>
//   )
// }

import { useReducer } from "react"

const initialValue = 5

function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return state + action.value
    case "decrement":
      return state - action.value
    case "reset":
      return action.value
    default:
      return state
  }
}

export function Compteur() {
  const [count, dispatch] = useReducer(reducer, initialValue)

  return (
    <>
      <p>Valeur : {count}</p>
      <button onClick={() => dispatch({ type: "increment", value: 1 })}>+1</button>
      <button onClick={() => dispatch({ type: "decrement", value: 1 })}>-1</button>
      <button onClick={() => dispatch({ type: "reset", value: initialValue })}>Reset</button>
    </>
  )
}