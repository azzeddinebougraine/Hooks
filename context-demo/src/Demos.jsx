import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { CounterContext } from "./CounterContext";
import { Page } from "./Page";
import { Compteur } from "./Compteur";
import Compteur1 from "./Compteur1";
import { SimpleForm } from "./SimpleForm";
import { ComplexForm } from "./ComplexForm";
import { ComplexFormHook } from "./ComplexFormHook";
import StudentListFetch from "./StudentListFetch";
import StudentListAxios from "./StudentListAxios";
import StudentList from "./StudentList";

const queryClient = new QueryClient();

function App() {
  const [count, setCount] = useState(0);

  return (
    <QueryClientProvider client={queryClient}>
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
        <hr />
        <StudentListFetch />
        <hr />
        <StudentListAxios />
        <hr />
        <StudentList />
      </CounterContext.Provider>
    </QueryClientProvider>
  );
}

export default App;