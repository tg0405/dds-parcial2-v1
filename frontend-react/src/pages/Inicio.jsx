import React from "react";
import { Link } from "react-router-dom";

export default function Inicio() {
  return (
    <div className="text-center mt-5">
      <h1 className="mb-4 text-primary">
        Bienvenido al Gestor de Publicaciones
      </h1>
      <p className="lead mb-5">
        API RESTful + SPA para gestionar usuarios, publicaciones y comentarios.
      </p>
      <Link to="/usuarios" className="btn btn-primary btn-lg shadow">
        Ver Usuarios
      </Link>
    </div>
  );
}
