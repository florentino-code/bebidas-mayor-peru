import hero from "../assets/hero.png";

function Hero() {
  return (
    <section className="grid items-center gap-10 rounded-3xl bg-blue-600 px-8 py-12 text-white md:grid-cols-2 md:px-14">
      <div>
        <span className="inline-block rounded-full bg-white/20 px-4 py-2 text-sm font-semibold">
          Distribución al por mayor
        </span>

        <h1 className="mt-6 text-4xl font-bold leading-tight md:text-5xl">
          Bebidas para tu negocio al mejor precio
        </h1>

        <p className="mt-5 max-w-xl text-lg text-blue-100">
          Encuentra cervezas, gaseosas, licores y agua para bodegas,
          restaurantes y comercios.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#productos"
            className="rounded-xl bg-white px-6 py-3 font-semibold text-blue-600 transition hover:bg-blue-50"
          >
            Ver productos
          </a>

          <a
            href="https://wa.me/51902047869"
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-white px-6 py-3 font-semibold transition hover:bg-white hover:text-blue-600"
          >
            Cotizar ahora
          </a>
        </div>
      </div>

      <div className="flex justify-center">
        <img
          src={hero}
          alt="Variedad de bebidas"
          className="max-h-96 w-full object-contain"
        />
      </div>
    </section>
  );
}

export default Hero;