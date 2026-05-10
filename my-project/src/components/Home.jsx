import Json from "../data/producto.json"
import TarjetaProducto from "./TarjetaProducto"

export default function Home() {
  return (
    <section className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-6">
        Catálogo de Productos
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Json.productos.map((p) => (
          <TarjetaProducto key={p.id} producto={p} />
        ))}
      </div>
    </section>
  )
}
