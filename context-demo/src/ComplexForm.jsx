import { useState } from "react";

export function ComplexForm() {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    age: "",
    motDePasse: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Données du formulaire :", formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>Nom: </label>
      <input type="text" name="nom" value={formData.nom} onChange={handleChange} />
      <br />
      <label>Prénom: </label>
      <input type="text" name="prenom" value={formData.prenom} onChange={handleChange} />
      <br />
      <label>Email: </label>
      <input type="email" name="email" value={formData.email} onChange={handleChange} />
      <br />
      <label>Âge: </label>
      <input type="number" name="age" value={formData.age} onChange={handleChange} />
      <br />
      <label>Mot de passe: </label>
      <input type="password" name="motDePasse" value={formData.motDePasse} onChange={handleChange} />
      <br />
      <button type="submit">Envoyer</button>
    </form>
  );
}