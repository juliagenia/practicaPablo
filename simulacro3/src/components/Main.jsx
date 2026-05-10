import { useState } from "react";
import Vehiculos from "./Vehiculos.jsx";
import SeleccionServicios from "./SeleccionServicios.jsx";

export default function Main() {
  const [vehiculoSeleccionado, setVehiculoSeleccionado] = useState(null);
  const [servicioSeleccionado, setServicioSeleccionado] = useState(null);

  return (
    <main className="p-6">
      {!vehiculoSeleccionado ? (
        <Vehiculos onSeleccionar={setVehiculoSeleccionado} />
      ) : (
        <>
          <SeleccionServicios
            vehiculo={vehiculoSeleccionado}
            servicioSeleccionado={servicioSeleccionado}
            onSeleccionarServicio={setServicioSeleccionado}
          />

          {/* Panel de confirmación */}
          {servicioSeleccionado && (
            <div className="mt-6 bg-black bg-opacity-80 p-6 rounded-lg shadow-lg text-center">
              <p className="font-bold text-yellow-400 text-lg">
                Presupuesto Confirmado: {vehiculoSeleccionado.marca} {vehiculoSeleccionado.modelo} - {servicioSeleccionado.nombre}
              </p>
              <p className="text-2xl text-red-400">Total: ${servicioSeleccionado.precio}</p>
              <button className="mt-4 bg-yellow-500 text-black font-bold py-2 px-6 rounded hover:bg-yellow-600">
                Agendar Turno
              </button>
            </div>
          )}

          {/* Botón volver */}
          <button
            onClick={() => { setVehiculoSeleccionado(null); setServicioSeleccionado(null); }}
            className="mt-6 bg-red-500 text-white font-bold py-2 px-4 rounded hover:bg-red-600"
          >
            Volver a selección de vehículo
          </button>
        </>
      )}
    </main>
  );
}
