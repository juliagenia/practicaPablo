export default function TarjetaProducto({ producto }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
      <img
        src={producto.imagen}
        alt={producto.nombre}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
          {producto.nombre}
        </h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          {producto.descripcion}
        </p>
        <p className="mt-4 text-xl font-bold text-blue-600 dark:text-blue-300">
          ${producto.precioBase}
        </p>
        <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Comprar
        </button>
      </div>
    </div>
  )
}
