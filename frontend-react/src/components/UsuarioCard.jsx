export default function UsuarioCard({ usuario }) {
  return (
    <div className="card mb-3 p-3">
      <h5 className="card-title">{usuario.nombre}</h5>
      <p className="card-text">
        <strong>Email:</strong> {usuario.correo} <br />
        <strong>Ciudad:</strong> {usuario.ciudad}
      </p>
      <Link
        to={`/usuarios/${usuario.id}/publicaciones`}
        className="btn btn-outline-primary btn-sm"
      >
        Ver publicaciones
      </Link>
    </div>
  );
}
