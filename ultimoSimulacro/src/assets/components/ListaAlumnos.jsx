import { useState } from "react";
import data from "./data/alumnos.json"; // tu JSON completo

function ListaAlumnos() {
  const [alumnoSeleccionado, setAlumnoSeleccionado] = useState(null);

  return (
    <section className="p-6">
      <h2 className="text-2xl font-bold mb-4">
        {data.curso.materia} - {data.curso.año} / {data.curso.cuatrimestre}° Cuatrimestre
      </h2>

      {/* Grid de tarjetas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.alumnos.map((alumno) => (
          <button
            key={alumno.id}
            onClick={() => setAlumnoSeleccionado(alumno)}
            className={`flex flex-col items-center p-4 rounded-lg shadow-md transition 
              ${
                alumnoSeleccionado?.id === alumno.id
                  ? "bg-blue-500 text-white"
                  : "bg-white hover:bg-gray-100"
              }`}
          >
            <img
              src={alumno.foto}
              alt={alumno.nombre}
              className="w-24 h-24 rounded-full mb-3 border-2 border-gray-300"
            />
            <h3 className="text-lg font-semibold">
              {alumno.nombre} {alumno.apellido}
            </h3>
            <p className="text-sm text-gray-600">Legajo: {alumno.id}</p>
          </button>
        ))}
      </div>

      {/* Panel de detalle */}
      {alumnoSeleccionado && (
        <div className="mt-6 p-6 border rounded-lg bg-gray-50">
          <h3 className="text-xl font-bold mb-2">Alumno Seleccionado</h3>
          <p>
            <span className="font-semibold">Nombre:</span> {alumnoSeleccionado.nombre}{" "}
            {alumnoSeleccionado.apellido}
          </p>
          <p>
            <span className="font-semibold">Legajo:</span> {alumnoSeleccionado.id}
          </p>
          <p className="mt-2 font-semibold">Notas:</p>
          <ul className="list-disc list-inside">
            {alumnoSeleccionado.notas.map((nota, i) => (
              <li key={i}>Examen {i + 1}: {nota}</li>
            ))}
          </ul>
          <p className="mt-2">
            <span className="font-semibold">Promedio:</span>{" "}
            {(
              alumnoSeleccionado.notas.reduce((acc, n) => acc + n, 0) /
              alumnoSeleccionado.notas.length
            ).toFixed(2)}
          </p>
        </div>
      )}
    </section>
  );
}

export default ListaAlumnos;
