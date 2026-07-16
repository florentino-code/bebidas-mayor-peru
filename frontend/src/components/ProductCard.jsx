import { Link } from "react-router-dom";

function ProductCard({
  id,
  nombre,
  precio,
  descripcion,
  imagen,
  marca,
  stock,
  oferta,
  rating,
  agregarAlCarrito,
}) {
  const cotizarPorWhatsApp = () => {
    if (stock <= 0) return;

    const mensaje = `Hola, quiero cotizar el producto ${nombre} con precio S/ ${precio.toFixed(
      2
    )}`;

    const mensajeCodificado = encodeURIComponent(mensaje);

    window.open(
      `https://wa.me/51902047869?text=${mensajeCodificado}`,
      "_blank"
    );
  };

  return (
    <Link to={`/producto/${id}`}>
      <div className="relative overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl">
        {oferta && (
          <span className="absolute left-4 top-4 rounded-full bg-red-500 px-3 py-1 text-sm font-bold text-white">
            Oferta
          </span>
        )}

        <img
          src={imagen}
          alt={nombre}
          className="h-52 w-full bg-white object-contain p-4"
        />

        <div className="p-5">
          <h3 className="text-xl font-bold text-gray-900">
            {nombre}
          </h3>

          <p className="mt-2 text-gray-500">
            {descripcion}
          </p>

          <div className="mt-3 flex items-center justify-between text-sm">
            <span className="font-medium text-gray-700">
              Marca: {marca}
            </span>

            <span
              className={
                stock > 0
                  ? "font-semibold text-green-600"
                  : "font-semibold text-red-600"
              }
            >
              {stock > 0 ? `Stock: ${stock}` : "Agotado"}
            </span>
          </div>

          <div className="mt-2 flex items-center gap-2">
            <span className="text-yellow-500">⭐⭐⭐⭐⭐</span>

            <span className="text-sm text-gray-500">
              {rating}
            </span>
          </div>

          <div className="mt-5">
            <span className="text-2xl font-bold text-blue-600">
              S/ {precio.toFixed(2)}
            </span>

            <div className="mt-4 flex gap-3">
              <button
                type="button"
                onClick={(evento) => {
                  evento.preventDefault();
                  agregarAlCarrito();
                }}
                disabled={stock <= 0}
                className={`flex-1 rounded-lg px-4 py-2 font-medium text-white transition ${
                  stock > 0
                    ? "bg-blue-600 hover:bg-blue-700"
                    : "cursor-not-allowed bg-gray-400"
                }`}
              >
                {stock > 0 ? "Agregar" : "Agotado"}
              </button>

              <button
                type="button"
                onClick={(evento) => {
                  evento.preventDefault();
                  cotizarPorWhatsApp();
                }}
                disabled={stock <= 0}
                className={`flex-1 rounded-lg px-4 py-2 font-medium text-white transition ${
                  stock > 0
                    ? "bg-green-600 hover:bg-green-700"
                    : "cursor-not-allowed bg-gray-400"
                }`}
              >
                Cotizar
              </button>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;