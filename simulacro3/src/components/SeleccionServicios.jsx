import serviciosData from "../data/servicios.json";

export default function SeleccionServicios({ vehiculo, servicioSeleccionado, onSeleccionarServicio }) {
  const obtenerServicios = (vehiculoId) => {
    const cotizacion = serviciosData.cotizaciones.find(c => c.vehiculoId === vehiculoId);
    return cotizacion ? cotizacion.servicios : [];
  };

  return (
    <div>
      {/* Tarjeta resumen del vehículo */}
      <div className="flex items-center space-x-4 bg-black text-white rounded-lg shadow-md p-4 mb-6 border border-yellow-500">
        <img src={vehiculo.img} alt={vehiculo.modelo} className="h-20 w-20 object-cover rounded" />
        <div>
          <h3 className="text-xl font-bold text-yellow-400">{vehiculo.marca}</h3>
          <p className="text-red-400">{vehiculo.modelo} - {vehiculo.anio}</p>
        </div>
      </div>

      {/* Lista de servicios */}
      <h2 className="text-2xl font-bold mb-4 text-yellow-400">Servicios disponibles</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {obtenerServicios(vehiculo.id).map((servicio) => (
          <div
            key={servicio.id}
            onClick={() => onSeleccionarServicio(servicio)}
            className={`cursor-pointer p-4 rounded-lg shadow-md transition duration-300 
              ${servicioSeleccionado?.id === servicio.id 
                ? "bg-yellow-500 border-4 border-red-600 text-black" 
                : "bg-red-700 text-white hover:bg-red-600"}`}
          >
            <h3 className="font-bold">{servicio.nombre}</h3>
            <p>Precio: ${servicio.precio}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

