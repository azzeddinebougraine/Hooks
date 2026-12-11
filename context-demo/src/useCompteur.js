import { useState } from "react"

export function useCompteur() {
  const [compteur, setCompteur] = useState(0)

  function incrementer() {
    setCompteur(compteur + 1)
  }

  return { compteur, incrementer }
}