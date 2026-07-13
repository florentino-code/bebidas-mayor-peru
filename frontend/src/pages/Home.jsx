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
        <h2 className="mb-8 text-3xl font-bold">
          Productos destacados
        </h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {productosFiltrados.map((producto) => (
            <ProductCard
              key={producto.id}
              nombre={producto.nombre}
              precio={producto.precio}
              descripcion={producto.descripcion}
              imagen={producto.imagen}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;