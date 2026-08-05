export default function Stats() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-8">
        <h2 className="text-center text-4xl font-bold text-[#111111]">Why Choose Us</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          <div className="rounded-2xl bg-[#F4F6F8] p-8 text-center shadow-sm">
            <h3 className="text-3xl font-bold text-[#00B5C8]">10+</h3>
            <p className="mt-3 text-gray-600">Digital experiences launched</p>
          </div>
          <div className="rounded-2xl bg-[#F4F6F8] p-8 text-center shadow-sm">
            <h3 className="text-3xl font-bold text-[#00B5C8]">100%</h3>
            <p className="mt-3 text-gray-600">Focused on user-centered design</p>
          </div>
          <div className="rounded-2xl bg-[#F4F6F8] p-8 text-center shadow-sm">
            <h3 className="text-3xl font-bold text-[#00B5C8]">24/7</h3>
            <p className="mt-3 text-gray-600">Support for continuous growth</p>
          </div>
        </div>
      </div>
    </section>
  );
}
