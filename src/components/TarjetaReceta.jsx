function TarjetaReceta({
  receta,
  editarReceta,
  eliminarReceta
}) {
  return (
    <div className="card">

      <img
        src={receta.imagen}
        alt={receta.nombre}
      />

      <h3>{receta.nombre}</h3>

      <p>{receta.descripcion}</p>

      <button
        onClick={() => editarReceta(receta)}
      >
        ✏️ Editar
      </button>

      <button
        onClick={() => eliminarReceta(receta.id)}
      >
        🗑️ Eliminar
      </button>

    </div>
  )
}

export default TarjetaReceta
