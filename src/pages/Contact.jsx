export default function Contact() {
  return (
    <section className="section">
      <div className="container max-w-4xl">
        <h1 className="section-title">Contact us</h1>
        <p className="section-subtitle">We’d love to hear from you.</p>
        <form className="card p-6 space-y-4 max-w-3xl" onSubmit={(e)=>e.preventDefault()} role="form" aria-label="Contact form">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
            <input id="name" type="text" className="w-full border rounded-xl p-2" required />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
            <input id="email" type="email" className="w-full border rounded-xl p-2" required />
          </div>
          <div>
            <label htmlFor="msg" className="block text-sm font-medium text-gray-700">Message</label>
            <textarea id="msg" rows="5" className="w-full border rounded-xl p-2" required></textarea>
          </div>
          <button className="btn-primary">Send</button>
        </form>
      </div>
    </section>
  )
}
