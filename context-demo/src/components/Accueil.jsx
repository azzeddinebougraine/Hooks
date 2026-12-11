import { useNavigate } from "react-router-dom";

export default function Accueil() {
  const navigate = useNavigate();

  const goToAbout = () => {
    navigate("/apropos");
  };

  return (
    <div>
      <p>Page d'Accueil</p>
      <button onClick={goToAbout}>Aller à À propos</button>
    </div>
  );
}