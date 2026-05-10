import logo from "../../data/logoInstituto.png"
function Header(){
    return(
        <header className="flex flex-col items-center bg-red-800 p-6">
            <div>
                <img src={logo} alt="Logo Instituto" className="h-10 w-auto mr-2" />
                <h2 className= "text-blue-600 dark:text-sky-400">"Programación Web 2"</h2>
                <h1 className="text-blue text-2xl font-bold">Panel de Calificaciones</h1>
            </div>
        </header>
    )
}
export default Header;