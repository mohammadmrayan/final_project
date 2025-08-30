import { useCart } from '../context/CartContext'

export default function CartSidebar({ open, onClose }) {
  const { cart, removeFromCart, clearCart } = useCart()

  if (!open) return null

  const total = cart.reduce((sum, item) => {
    const n = parseFloat(String(item.price).replace('$','')) || 0
    return sum + n
  }, 0)

  return (
    <>
      <div className="fixed inset-0 bg-black/30 z-40" onClick={onClose} aria-hidden="true"></div>
      <aside className="fixed top-0 right-0 w-80 max-w-full h-full bg-white shadow-xl p-4 z-50 overflow-y-auto" aria-label="Shopping cart">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Your cart</h2>
          <button onClick={onClose} className="btn-outline">Close</button>
        </div>
        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <ul className="space-y-3">
            {cart.map((c, i) => (
              <li key={i} className="flex items-center justify-between border-b pb-2">
                <div className="min-w-0">
                  <p className="font-medium truncate">{c.title}</p>
                  <p className="text-sm text-gray-600">{c.price}</p>
                </div>
                <button className="text-red-600 text-sm" onClick={() => removeFromCart(i)}>Remove</button>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-4 flex items-center justify-between">
          <span className="font-semibold">Total</span>
          <span className="font-bold">${total.toFixed(2)}</span>
        </div>
        <button className="btn-primary w-full mt-4" onClick={() => { clearCart(); onClose(); }}>Checkout</button>
      </aside>
    </>
  )
}
