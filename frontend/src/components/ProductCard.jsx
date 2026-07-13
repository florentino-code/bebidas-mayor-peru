function ProductCard({ nombre, precio, descripcion, imagen }) {
  const cotizarPorWhatsApp = () => {
    const mensaje = `Hola, quiero cotizar el producto ${nombre} con precio S/ ${precio.toFixed(2)}`;

    const mensajeCodificado = encodeURIComponent(mensaje);

    window.open(
      `https://wa.me/51902047869?text=${mensajeCodificado}`,
      "_blank"
    );
  };

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl">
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

        <div className="mt-5 flex items-center justify-between">
          <span className="text-2xl font-bold text-blue-600">
            S/ {precio.toFixed(2)}
          </span>

          <button
            type="button"
            onClick={cotizarPorWhatsApp}
            className="rounded-lg bg-green-600 px-4 py-2 font-medium text-white transition hover:bg-green-700"
          >
            Cotizar
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;