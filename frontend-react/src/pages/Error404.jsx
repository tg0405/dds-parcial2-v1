import React from "react";
import { Link } from "react-router-dom";

export default function Error404() {
  return (
    <div className="text-center py-5">
      <h1 className="display-4 text-danger">404</h1>
      <p className="lead text-secondary mb-4">Página no encontrada.</p>
      <Link to="/" className="btn btn-primary">
        Volver al inicio
      </Link>
    </div>
  );
}
