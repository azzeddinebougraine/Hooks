import { useRef } from "react";

export function CompteurSilencieux() {
  const nbClics = useRef(0);

  function cliquer() {
    nbClics.current = nbClics.current + 1;
    console.log(`Nombre de clics : ${nbClics.current}`);
  }

  return <button onClick={cliquer}>Cliquer (voir la console)</button>;
}