function FormularioReceta({
  receta,
  manejarCambio,
  guardarReceta,
  editando,
  limpiarFormulario
}) {

  return (

    <form onSubmit={guardarReceta}>

      <input
        type="text"
        name="nombre"
        placeholder="Nombre de la receta"
        value={receta.nombre}
        onChange={manejarCambio}
      />

      <input
        type="text"
        name="descripcion"
        placeholder="Descripción"
        value={receta.descripcion}
        onChange={manejarCambio}
      />

      <input
        type="text"
        name="imagen"
        placeholder="Ruta o URL de la imagen"
        value={receta.imagen}
        onChange={manejarCambio}
      />

      <button type="submit">
        {editando ? "Actualizar receta" : "Agregar receta"}
      </button>

      {editando && (
        <button
          type="button"
          onClick={limpiarFormulario}
        >
          Cancelar
        </button>
      )}

    </form>

  );

}

export default FormularioReceta;