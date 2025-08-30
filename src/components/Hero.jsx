import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 to-white">
      <div className="container max-w-6xl section">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight text-gray-900">
              Learn a new skill today with <span className="text-primary-700">Edusion</span>
            </h1>
            <p className="mt-4 text-gray-600">High‑quality courses by industry experts, with a smooth, responsive experience.</p>
            <div className="mt-6 flex gap-3">
              <Link to="/courses" className="btn-primary">Get started</Link>
              <Link to="/about" className="btn-outline">Learn more</Link>
            </div>
          </div>
          <div className="relative">
            <img src="/assets/home-image.png" alt="Online learning" className="rounded-2xl shadow-lg" />
            <span className="absolute -bottom-4 -left-4 badge">100+ courses</span>
          </div>
        </div>
      </div>
    </section>
  )
}
