import vehiculosData from "../data/vehiculos.json";

export default function Vehiculos({ onSeleccionar }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {vehiculosData.vehiculos.map((v) => (
        <div
          key={v.id}
          onClick={() => onSeleccionar(v)}
          className="cursor-pointer bg-black text-white rounded-lg shadow-lg overflow-hidden hover:scale-105 transform transition duration-300 border-2 border-yellow-500"
        >
          <img src={v.img} alt={v.modelo} className="w-full h-48 object-cover" />
          <div className="p-4 text-center">
            <h3 className="text-xl font-bold text-yellow-400">{v.marca}</h3>
            <p className="text-red-400">{v.modelo}</p>
            <p className="text-gray-300">Año: {v.anio}</p>
          </div>
        </div>
      ))}
    </div>
  );
}


