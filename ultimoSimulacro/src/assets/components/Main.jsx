import { useState } from "react";
import data from "../../data/alumnos.json";
import PanelRendimiento from "./PanelRendimiento";

export default function Main() {
  const [alumnoSeleccionado, setAlumnoSeleccionado] = useState(null);

  return (
    <main className="flex flex-1">
      {/* Lista lateral de alumnos */}
      <aside className="w-1/3 p-6 border-r">
        <h2 className="text-lg font-bold mb-4">Lista de Alumnos</h2>
        <div className="space-y-2">
          {data.alumnos.map((alumno) => (
            <button
              key={alumno.id}
              onClick={() => setAlumnoSeleccionado(alumno)}
              className={`w-full text-left p-3 rounded-lg border transition 
                ${
                  alumnoSeleccionado?.id === alumno.id
                    ? "bg-blue-500 text-white"
                    : "hover:bg-gray-100"
                }`}
            >
              {alumno.nombre} {alumno.apellido} ({alumno.id})
            </button>
          ))}
        </div>
      </aside>

      {/* Panel de rendimiento */}
      <PanelRendimiento alumno={alumnoSeleccionado} />
    </main>
  );
}
