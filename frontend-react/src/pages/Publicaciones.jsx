import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function Publicaciones() {
  const { id } = useParams();
  const [publicaciones, setPublicaciones] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:3000/usuarios/${id}/publicaciones`)
      .then((res) => res.json())
      .then((data) => setPublicaciones(data))
      .catch((err) => console.error("Error al cargar publicaciones:", err));
  }, [id]);

  return (
    <div className="container">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-primary">Publicaciones del Usuario {id}</h2>
        <Link to="/usuarios" className="btn btn-secondary btn-sm">
          ← Volver
        </Link>
      </div>

      {publicaciones.length === 0 ? (
        <p className="text-muted text-center">
          No hay publicaciones disponibles.
        </p>
      ) : (
        publicaciones.map((p) => (
          <div key={p.id} className="card mb-4 p-3">
            <h5 className="card-title text-primary">{p.titulo}</h5>
            <p className="card-text">{p.contenido}</p>

            <h6 className="text-secondary">Comentarios:</h6>
            {p.comentarios?.length > 0 ? (
              <ul className="list-group list-group-flush">
                {p.comentarios.map((c) => (
                  <li key={c.id} className="list-group-item">
                    <strong>{c.autor}:</strong> {c.texto}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted">Sin comentarios.</p>
            )}
          </div>
        ))
      )}
    </div>
  );
}
