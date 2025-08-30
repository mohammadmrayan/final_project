import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/courses', label: 'Courses' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar({ onOpenCart }) {
  const { user, signOut } = useAuth()
  const { cart } = useCart()
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const submitSearch = (e) => {
    e.preventDefault()
    navigate(`/courses?q=${encodeURIComponent(query)}`)
  }

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b" role="banner" aria-label="Header">
      <div className="container max-w-6xl">
        <div className="flex items-center justify-between py-3">
          <Link to="/" className="flex items-center gap-2 font-extrabold text-primary-700 text-xl">
            <img src="/assets/logo.png" alt="Logo" className="w-32 " />
            
          </Link>

          <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
            {navItems.map(({to, label}) => (
              <NavLink
                key={to}
                to={to}
                className={({isActive}) => 'font-medium hover:text-primary-700 ' + (isActive ? 'text-primary-700' : 'text-gray-700')}
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <form onSubmit={submitSearch} className="hidden md:flex items-center gap-2">
              <input
                type="search"
                placeholder="Search courses..."
                value={query}
                onChange={(e)=>setQuery(e.target.value)}
                className="rounded-xl px-3 py-2 border"
                aria-label="Search courses"
              />
            </form>

            <button className="btn-outline" onClick={onOpenCart} aria-label="Open cart">
              🛒 <span className="ml-1 text-sm">({cart.length})</span>
            </button>

            {user ? (
              <>
                <span className="text-sm text-gray-700">Hi, {user.name}</span>
                <button onClick={signOut} className="btn-outline">Sign out</button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-outline">Log in</Link>
                <Link to="/signup" className="btn-primary">Sign up</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
