
export default function PanelRendimiento({ alumno }) {
  if (!alumno) {
    return (
      <div className="flex-1 p-6 flex items-center justify-center text-gray-500">
        Seleccione un alumno del listado para ver su rendimiento
      </div>
    );
  }

  // cálculo del promedio
  const promedio = Number(
    (
      alumno.notas.reduce((acc, n) => acc + n, 0) / alumno.notas.length
    ).toFixed(1)
  );

  // lógica de condición y estilos
  let condicion;
  let estilo;

  if (promedio >= 8) {
    condicion = "PROMOCIONADO";
    estilo = "border-blue-600 bg-blue-100"; // azul fuerte
  } else if (promedio >= 6) {
    condicion = "REGULAR";
    estilo = "border-blue-400 bg-blue-50"; // azul suave
  } else {
    condicion = "LIBRE";
    estilo = "border-red-600 bg-red-100"; // rojo intenso
  }

  return (
    <div className="flex-1 p-6">
      <div className={`p-6 border-4 rounded-lg ${estilo}`}>
        <div className="flex items-center space-x-4">
          <img
            src={alumno.foto}
            alt={alumno.nombre}
            className="w-20 h-20 rounded-full border"
          />
          <div>
            <h3 className="text-xl font-bold">
              {alumno.nombre} {alumno.apellido}
            </h3>
            <p className="text-sm text-gray-600">Legajo: {alumno.id}</p>
          </div>
        </div>
        <div className="mt-4">
          <p>
            <span className="font-semibold">Notas:</span>{" "}
            {alumno.notas.join(", ")}
          </p>
          <p>
            <span className="font-semibold">Promedio:</span> {promedio}
          </p>
          <p>
            <span className="font-semibold">Condición Final:</span> {condicion}
          </p>
        </div>
      </div>
    </div>
  );
}
