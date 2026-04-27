export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center px-6">
      <section className="max-w-4xl bg-white shadow-lg rounded-2xl overflow-hidden">
        
        <img
          src="/about.jpg" 
          alt="Equipo de trabajo"
          className="w-full h-64 object-cover"
        />

        <div className="p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Sobre Nosotros
          </h1>

          <p className="text-gray-600 mb-4">
            Bienvenido a nuestra aplicación. Esta página está diseñada para darte
            información sobre quiénes somos y qué hacemos.
          </p>

          <p className="text-gray-600 mb-4">
            Usamos tecnologías modernas como{" "}
            <span className="font-semibold">React</span>,{" "}
            <span className="font-semibold">TypeScript (TSX)</span> y{" "}
            <span className="font-semibold">Tailwind CSS</span>.
          </p>

          <a
            href="/"
            className="inline-block mt-4 bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-100"
          >
            Volver al inicio
          </a>
        </div>
      </section>
    </main>
  );
}