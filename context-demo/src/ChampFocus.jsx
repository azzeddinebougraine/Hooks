import { useRef } from "react";

export function ChampFocus() {
  const inputRef = useRef(null);

  function donnerFocus() {
    inputRef.current.focus();
  }

  return (
    <>
      <input ref={inputRef} type="text" placeholder="Votre nom" />
      <button onClick={donnerFocus}>Donner le focus</button>
    </>
  );
}