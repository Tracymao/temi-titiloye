export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-violet-950/20 via-background to-background" />

      <div className="mx-auto max-w-4xl text-center">
        <p className="mb-4 text-violet-400">DATA ENGINEER</p>

        <h1 className="text-6xl font-bold leading-tight md:text-8xl">
          Temi
          <br />
          Titiloye
        </h1>

        <p className="mx-auto mt-8 max-w-2xl text-lg text-slate-400">
          Building the invisible systems behind extraordinary products.
        </p>

        <div className="mt-12 flex justify-center gap-4">
          <button className="rounded-full bg-violet-600 px-8 py-4 text-white transition hover:bg-violet-500">
            View Projects
          </button>

          <button className="rounded-full border border-white/10 px-8 py-4 text-white transition hover:border-violet-500">
            Contact Me
          </button>
        </div>
      </div>
    </section>
  );
}