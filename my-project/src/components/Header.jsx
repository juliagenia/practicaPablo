export default function Header() {
  return (
    <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Mi Proyecto</h1>
      <button
        onClick={() => document.documentElement.classList.toggle("dark")}
        className="px-3 py-1 bg-white text-blue-600 rounded hover:bg-gray-200"
      >
        Alternar modo oscuro
      </button>
    </header>
  )
}
