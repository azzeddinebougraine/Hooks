import { useCompteur } from "./useCompteur"

function Compteur1() {
  const { compteur, incrementer } = useCompteur()

  return (
    <>
      <h3>Compteur 1</h3>
      <p>{compteur}</p>
      <button onClick={incrementer}>
        Incrémenter
      </button>
    </>
  )
}

export default Compteur1