import { Link, useParams } from "react-router-dom";
import productos from "../data/productos";

function ProductDetail() {
  const { id } = useParams();

  const producto = productos.find(
    (productoActual) => productoActual.id === Number(id)
  );

  if (!producto) {
    return (
      <main className="mx-auto max-w-7xl px-6 py-16 text-center">
        <h1 className="text-4xl font-bold text-gray-900">
          Producto no encontrado
        </h1>

        <Link
          to="/"
          className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Volver al inicio
        </Link>
      </main>
    );
  }

  const cotizarPorWhatsApp = () => {
    const mensaje = `Hola, quiero cotizar el producto ${
      producto.nombre
    } con precio S/ ${producto.precio.toFixed(2)}`;

    window.open(
      `https://wa.me/51902047869?text=${encodeURIComponent(mensaje)}`,
      "_blank"
    );
  };

  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      <Link
        to="/"
        className="font-semibold text-blue-600 hover:text-blue-700"
      >
        ← Volver al catálogo
      </Link>

      <section className="mt-8 grid gap-12 rounded-3xl bg-white p-8 shadow-md md:grid-cols-2">
        <div className="relative flex min-h-96 items-center justify-center rounded-2xl bg-gray-50 p-8">
          {producto.oferta && (
            <span className="absolute left-5 top-5 rounded-full bg-red-500 px-4 py-2 font-bold text-white">
              Oferta
            </span>
          )}

          <img
            src={producto.imagen}
            alt={producto.nombre}
            className="max-h-96 w-full object-contain"
          />
        </div>

        <div className="flex flex-col justify-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            {producto.categoria}
          </span>

          <h1 className="mt-3 text-4xl font-bold text-gray-900">
            {producto.nombre}
          </h1>

          <div className="mt-4 flex items-center gap-3">
            <span className="text-yellow-500">⭐⭐⭐⭐⭐</span>
            <span className="text-gray-600">{producto.rating}</span>
          </div>

          <p className="mt-6 text-lg text-gray-600">
            {producto.descripcion}
          </p>

          <div className="mt-6 space-y-2">
            <p>
              <span className="font-semibold">Marca:</span>{" "}
              {producto.marca}
            </p>

            <p
              className={
                producto.stock > 0
                  ? "font-semibold text-green-600"
                  : "font-semibold text-red-600"
              }
            >
              {producto.stock > 0
                ? `Stock disponible: ${producto.stock}`
                : "Producto agotado"}
            </p>
          </div>

          <p className="mt-8 text-4xl font-bold text-blue-600">
            S/ {producto.precio.toFixed(2)}
          </p>

          <button
            type="button"
            onClick={cotizarPorWhatsApp}
            disabled={producto.stock <= 0}
            className={`mt-8 rounded-xl px-6 py-4 font-semibold text-white transition ${
              producto.stock > 0
                ? "bg-green-600 hover:bg-green-700"
                : "cursor-not-allowed bg-gray-400"
            }`}
          >
            {producto.stock > 0
              ? "Cotizar por WhatsApp"
              : "Producto agotado"}
          </button>
        </div>
      </section>
    </main>
  );
}

export default ProductDetail;