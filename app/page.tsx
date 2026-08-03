export default function Home() {
  return (
    <main
      className="relative min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage: "url('/images/hero.png')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white">
        <h1 className="text-6xl font-bold mb-6">
          Digital Solutions Lab
        </h1>

        <p className="text-2xl mb-10">
          Turning Problems Into Products
        </p>

        <a
          href="/dashboard"
          className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-full text-xl font-semibold transition"
        >
          Start Your Journey →
        </a>
      </div>
    </main>
  );
}