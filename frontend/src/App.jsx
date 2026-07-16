import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import Carrito from "./pages/Carrito";

function App() {
  const [busqueda, setBusqueda] = useState("");
  const [categoriaSeleccionada, setCategoriaSeleccionada] =
    useState("Todas");

  const [carrito, setCarrito] = useState([]);

  const agregarAlCarrito = (producto) => {
    setCarrito((carritoActual) => [...carritoActual, producto]);
  };

  return (
    <>
      <Navbar cantidadCarrito={carrito.length} />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              busqueda={busqueda}
              setBusqueda={setBusqueda}
              categoriaSeleccionada={categoriaSeleccionada}
              setCategoriaSeleccionada={setCategoriaSeleccionada}
              agregarAlCarrito={agregarAlCarrito}
              cantidadCarrito={carrito.length}
            />
          }
        />

        <Route
          path="/producto/:id"
          element={<ProductDetail />}
        />
        <Route
          path="/carrito"
          element={<Carrito />}
        />
      </Routes>
    </>
  );
}

export default App;