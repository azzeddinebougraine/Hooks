import { useEffect, useState } from "react";

function StudentListFetch() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await fetch("http://localhost:3001/students");
        if (!response.ok) {
          throw new Error("Erreur lors de la récupération des données");
        }
        const data = await response.json();
        setStudents(data);
      } catch (error) {
        console.error("Erreur lors de l'appel API :", error);
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  if (loading) return <p>Chargement des données...</p>;
  if (error) return <p>Erreur</p>;

  return (
    <>
      <h2>Liste des étudiants (fetch)</h2>
      {students.map((student) => (
        <div key={student.id}>
          <p>Nom: {student.name}</p>
          <p>Âge: {student.age}</p>
        </div>
      ))}
    </>
  );
}

export default StudentListFetch;