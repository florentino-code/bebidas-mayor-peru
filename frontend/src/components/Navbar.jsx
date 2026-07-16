  import { Link } from "react-router-dom";

  function Navbar({ cantidadCarrito }) {
    return (
      <header className="bg-white shadow-sm">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="text-3xl">🥤</span>

            <h1 className="text-xl font-bold text-blue-600">
              Bebidas Mayor Perú
            </h1>
          </div>

          <div className="hidden items-center gap-8 md:flex">
            <a className="font-medium text-gray-700 hover:text-blue-600" href="#">
              Inicio
            </a>

            <a className="font-medium text-gray-700 hover:text-blue-600" href="#">
              Productos
            </a>

            <a className="font-medium text-gray-700 hover:text-blue-600" href="#">
              Promociones
            </a>

            <a className="font-medium text-gray-700 hover:text-blue-600" href="#">
              Nosotros
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/carrito"
              className="rounded-xl bg-green-600 px-5 py-2 font-medium text-white transition hover:bg-green-700"
            >
              🛒 Carrito({cantidadCarrito})
            </Link>

            <button className="rounded-xl bg-blue-600 px-5 py-2 font-medium text-white transition hover:bg-blue-700">
      Cotizar
    </button>
          </div>
        </nav>
      </header>
    );
  }

  export default Navbar;