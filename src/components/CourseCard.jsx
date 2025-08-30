import { useCart } from '../context/CartContext'

export default function CourseCard({ img, title, level='Beginner', price='Free' }) {
  const { addToCart } = useCart()
  return (
    <article className="card overflow-hidden" itemScope itemType="https://schema.org/Course">
      <img src={img} alt={title} className="w-full h-48 object-cover" loading="lazy" />
      <div className="p-4">
        <h3 className="font-bold text-lg" itemProp="name">{title}</h3>
        <p className="text-sm text-gray-600 mt-1" itemProp="audience" aria-label="Level">{level}</p>
        <div className="flex items-center justify-between mt-4">
          <span className="badge" aria-label="Price">{price}</span>
          <div className="flex gap-2">
            <button className="btn-outline" onClick={() => addToCart({ title, price })}>Add to cart</button>
            <button className="btn-primary">Details</button>
          </div>
        </div>
      </div>
    </article>
  )
}
