import { Navigate, useParams } from "react-router-dom";

export default function Profil() {
  const { id } = useParams();

  if (id == 10) {
    return <Navigate to="/" replace />;
  }

  return <div>Page de Profil : {id}</div>;
}