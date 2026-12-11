import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Accueil from "./components/Accueil";
import Apropos from "./components/Apropos";
import Contact from "./components/Contact";
import Navbar from "./components/Navbar";
import Profil from "./components/Profil";
import NotFound from "./components/NotFound";
import Dashboard from "./components/Dashboard";
import Stats from "./components/Stats";
import Settings from "./components/Settings";
import Demos from "./Demos";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/apropos" element={<Apropos />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/profil/:id" element={<Profil />} />
        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="stats" element={<Stats />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="/demos" element={<Demos />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}