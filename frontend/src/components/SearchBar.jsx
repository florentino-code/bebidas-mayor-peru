function SearchBar({ busqueda, setBusqueda }) {
  return (
    <div className="mt-10">
      <input
        type="text"
        placeholder="🔍 Buscar bebidas..."
        value={busqueda}
        onChange={(evento) => setBusqueda(evento.target.value)}
        className="w-full rounded-xl border border-gray-300 px-5 py-4 text-lg shadow-sm outline-none focus:border-blue-500"
      />
    </div>
  );
}

export default SearchBar;