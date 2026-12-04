import { useState } from "react";
import { CounterContext } from "./CounterContext";
import { Page } from "./Page";
import { Compteur } from "./Compteur";
import Compteur1 from "./Compteur1" 
import { SimpleForm } from "./SimpleForm";
import { ComplexForm } from "./ComplexForm";
import { ComplexFormHook } from "./ComplexFormHook";

function App() {
  const [count, setCount] = useState(0);

  return (
    <CounterContext.Provider value={{ count, setCount }}>
      <Page />
      <hr />
      <Compteur />
      <hr />
      <Compteur1 />
      <hr />
      <h2>simple form</h2>
      <SimpleForm />
      <hr />
      <h2>complexe form</h2>
      <ComplexForm />
      <hr />
      <ComplexFormHook />
    </CounterContext.Provider>
  );
}

export default App;
