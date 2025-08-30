export default function About() {
  return (
    <section className="section">
      <div className="container max-w-6xl grid md:grid-cols-2 gap-8 items-center">
        <div>
          <img src="/assets/about1.png" alt="About the platform" className="rounded-2xl shadow-md" />
        </div>
        <div>
          <h1 className="section-title">About us</h1>
          <p className="text-gray-700 leading-8">
            A modern e‑learning platform delivering high‑quality content with a clean, fast user experience.
          </p>
          <ul className="mt-6 space-y-2 text-gray-700 list-disc pl-5">
            <li>Fresh content added regularly</li>
            <li>Fast support</li>
            <li>Clear learning paths</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
