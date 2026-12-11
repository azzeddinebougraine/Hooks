import { CounterDisplay } from "./CounterDisplay";
import { CounterInput } from "./CounterInput";
import { CompteurSilencieux } from "./CompteurSilencieux";
import { ChampFocus } from "./ChampFocus";

export function Page() {
  return (
    <>
      <CounterDisplay />
      <CounterInput />
      <CompteurSilencieux />
      <ChampFocus />
    </>
  );
}