import { useEffect, useState } from "react";
import axios from "axios";

function StudentListAxios() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const axiosStudents = async () => {
      try {
        const response = await axios.get("http://localhost:3001/students");
        setStudents(response.data);
      } catch (error) {
        console.error("Erreur lors de l'appel API :", error);
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    axiosStudents();
  }, []);

  if (loading) return <p>Chargement des données...</p>;
  if (error) return <p>Erreur</p>;

  return (
    <>
      <h2>Liste des étudiants (axios)</h2>
      {students.map((student) => (
        <div key={student.id}>
          <p>Nom: {student.name}</p>
          <p>Âge: {student.age}</p>
        </div>
      ))}
    </>
  );
}

export default StudentListAxios;