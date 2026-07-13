function CategoryCard({ icono, nombre, activa, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full cursor-pointer flex-col items-center rounded-2xl p-6 shadow-md transition hover:scale-105 hover:shadow-xl ${
        activa
          ? "bg-blue-600 text-white"
          : "bg-white text-gray-900"
      }`}
    >
      <span className="text-5xl">{icono}</span>

      <span className="mt-4 text-lg font-semibold">
        {nombre}
      </span>
    </button>
  );
}

export default CategoryCard;