import Image from "next/image";

export default function ApparelPage() {
  return (
    <main className="min-h-screen bg-[#F4F6F8]">

      <section className="relative h-[450px]">

        <Image
          src="/Images/apparel.jpg"
          alt="Afrishore Apparel"
          fill
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/55" />

        <div className="absolute inset-0 flex items-center justify-center">

          <div className="text-center">

            <h1 className="text-6xl font-extrabold text-white">
              Afrishore Apparel
            </h1>

            <p className="mt-6 text-xl text-white/90">
              Corporate Clothing • Merchandise • Branding
            </p>

          </div>

        </div>

      </section>

      <section className="mx-auto max-w-7xl px-8 py-20">

        <div className="grid gap-8 md:grid-cols-3">

          <div className="rounded-3xl bg-white p-8 shadow-xl">
            <h2 className="text-2xl font-bold text-[#00B5C8]">
              Uniform Store
            </h2>

            <p className="mt-4 text-gray-600">
              Browse and order official Afrishore uniforms.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-xl">
            <h2 className="text-2xl font-bold text-[#00B5C8]">
              Merchandise
            </h2>

            <p className="mt-4 text-gray-600">
              Company gifts and promotional products.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-xl">
            <h2 className="text-2xl font-bold text-[#00B5C8]">
              Branding
            </h2>

            <p className="mt-4 text-gray-600">
              Logos, templates and brand assets.
            </p>
          </div>

        </div>

      </section>

    </main>
  );
}