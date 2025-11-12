import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/api/usuarios")
      .then((res) => res.json())
      .then(setUsuarios)
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h2 className="mb-4 text-primary">Usuarios</h2>

      <div className="row">
        {usuarios.length > 0 ? (
          usuarios.map((u) => (
            <div key={u.id} className="col-md-4 mb-4">
              <div className="card h-100 p-3">
                <h5 className="card-title">{u.nombre}</h5>
                <p className="card-text">Email:{u.correo}</p>
                <Link
                  to={`/usuarios/${u.id}/publicaciones`}
                  className="btn btn-outline-primary mt-auto"
                >
                  Ver publicaciones
                </Link>
              </div>
            </div>
          ))
        ) : (
          <p className="text-muted">Cargando usuarios...</p>
        )}
      </div>
    </div>
  );
}
