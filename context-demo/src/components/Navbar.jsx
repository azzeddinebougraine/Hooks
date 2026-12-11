import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <Link to="/">Accueil</Link> {" | "}
      <Link to="/apropos">À propos</Link> {" | "}
      <Link to="/contact">Contact</Link> {" | "}
      {/* <Link to="/demos">Demos</Link> {" | "} */}
      <Link to="/profil/1">Profil</Link> {" | "}
      <Link to="/profil/10">Profil 10</Link> {" | "}
      <Link to="/dashboard/stats">Dashboard/stats</Link> {" | "}
      <Link to="/dashboard/settings">Dashboard/settings</Link>
    </nav>
  );
}