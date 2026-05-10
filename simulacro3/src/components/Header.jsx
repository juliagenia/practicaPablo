export default function Header() {
  return (
    <header className="bg-gradient-to-r from-black via-yellow-500 to-green-600 p-6 shadow-lg">
      <div className="flex items-center justify-center space-x-6">
        {/* Logo */}
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRABUVR_zRCNAXH2ja3BJNffo-XfExf50gbUw&s"
          alt="Logo"
          className="h-20 w-20 rounded-full border-4 border-white shadow-md"
        />

        {/* Título */}
        <h1 className="text-white font-extrabold text-4xl md:text-5xl tracking-wide">
          Sistema de Autogestión de Turnos
        </h1>
      </div>
    </header>
  );
}
