export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 mt-12" role="contentinfo" aria-label="Footer">
      <div className="container max-w-6xl section">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h4 className="font-bold text-white mb-3">Edusion LMS</h4>
            <p className="text-gray-400">An Edusion-inspired learning platform UI.</p>
          </div>
          <div>
            <h5 className="font-semibold mb-2">Links</h5>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/" className="hover:text-white">Home</a></li>
              <li><a href="/about" className="hover:text-white">About</a></li>
              <li><a href="/courses" className="hover:text-white">Courses</a></li>
              <li><a href="/contact" className="hover:text-white">Contact</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold mb-2">Support</h5>
            <ul className="space-y-2 text-gray-400">
              <li>FAQ</li>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold mb-2">Newsletter</h5>
            <form className="flex gap-2" onSubmit={(e)=>e.preventDefault()}>
              <label htmlFor="email" className="sr-only">Email</label>
              <input id="email" type="email" required placeholder="Your email" className="flex-1 rounded-xl px-3 py-2 text-gray-900" />
              <button className="btn-primary">Subscribe</button>
            </form>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-6 text-sm text-gray-400 flex items-center justify-between">
          <p>© {new Date().getFullYear()} Edusion LMS</p>
          <p>Built with React + Tailwind</p>
        </div>
      </div>
    </footer>
  )
}
