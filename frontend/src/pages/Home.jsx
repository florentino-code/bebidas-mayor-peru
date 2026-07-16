import SearchBar from "../components/SearchBar";
import CategoryCard from "../components/CategoryCard";
import ProductCard from "../components/ProductCard";
import productos from "../data/productos";
import Hero from "../components/Hero";

function Home({
  busqueda,
  setBusqueda,
  categoriaSeleccionada,
  setCategoriaSeleccionada,
  agregarAlCarrito,
  
}) {
  const productosFiltrados = productos.filter((producto) => {
    const coincideBusqueda = producto.nombre
      .toLowerCase()
      .includes(busqueda.toLowerCase());

    const coincideCategoria =
      categoriaSeleccionada === "Todas" ||
      producto.categoria === categoriaSeleccionada;

    return coincideBusqueda && coincideCategoria;
  });

  return (
  <main className="mx-auto max-w-7xl px-6 py-16">
    <Hero />

    

    <div className="mt-10">
      <SearchBar
        busqueda={busqueda}
        setBusqueda={setBusqueda}
      />
    </div>

      <section className="mt-12">
        <h2 className="mb-6 text-2xl font-bold">
          Categorías
        </h2>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-5">
          <CategoryCard
            icono="🛒"
            nombre="Todas"
            activa={categoriaSeleccionada === "Todas"}
            onClick={() => setCategoriaSeleccionada("Todas")}
          />

          <CategoryCard
            icono="🍺"
            nombre="Cervezas"
            activa={categoriaSeleccionada === "Cervezas"}
            onClick={() => setCategoriaSeleccionada("Cervezas")}
          />

          <CategoryCard
            icono="🥃"
            nombre="Licores"
            activa={categoriaSeleccionada === "Licores"}
            onClick={() => setCategoriaSeleccionada("Licores")}
          />

          <CategoryCard
            icono="🥤"
            nombre="Gaseosas"
            activa={categoriaSeleccionada === "Gaseosas"}
            onClick={() => setCategoriaSeleccionada("Gaseosas")}
          />

          <CategoryCard
            icono="💧"
            nombre="Agua"
            activa={categoriaSeleccionada === "Agua"}
            onClick={() => setCategoriaSeleccionada("Agua")}
          />
        </div>
      </section>

      <section id="productos" className="mt-16">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-3xl font-bold">
            Productos destacados
          </h2>

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            {productosFiltrados.length} productos
          </span>
        </div>

        {productosFiltrados.length > 0 ? (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {productosFiltrados.map((producto) => (
              <ProductCard
                key={producto.id}
                id={producto.id}
                nombre={producto.nombre}
                precio={producto.precio}
                descripcion={producto.descripcion}
                imagen={producto.imagen}
                marca={producto.marca}
                stock={producto.stock}
                oferta={producto.oferta}
                rating={producto.rating}
                agregarAlCarrito={() => agregarAlCarrito(producto)}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-sm">
            <div className="text-6xl">🔍</div>

            <h3 className="mt-4 text-2xl font-bold text-gray-900">
              No se encontraron productos
            </h3>

            <p className="mt-2 text-gray-500">
              Prueba con otro nombre o selecciona una categoría diferente.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}

export default Home;