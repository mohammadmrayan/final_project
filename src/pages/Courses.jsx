import { useMemo, useState, useCallback, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import CourseCard from '../components/CourseCard'

const allCourses = [
  { title: 'React from Scratch', img: '/assets/pexels-karolina-grabowska-5882683.jpg', level: 'Beginner', price: 'Free' },
  { title: 'Advanced JavaScript', img: '/assets/pexels-caio-56759.jpg', level: 'Intermediate', price: '$19' },
  { title: 'CSS Grid & Flexbox', img: '/assets/pexels-olia-danilevich-4974912-1024x682.jpg', level: 'Beginner', price: '$9' },
  { title: 'UI/UX Foundations', img: '/assets/pexels-tiia-pakk-4350767.jpg', level: 'Intermediate', price: '$15' },
]

export default function Courses() {
  const [query, setQuery] = useState('')
  const [level, setLevel] = useState('All')
  const [params] = useSearchParams()

  useEffect(() => {
    const q = params.get('q') || ''
    setQuery(q)
  }, [params])

  const handleQuery = useCallback((e) => setQuery(e.target.value), [])
  const handleLevel = useCallback((e) => setLevel(e.target.value), [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return allCourses.filter(c => {
      const matchText = c.title.toLowerCase().includes(q)
      const matchLevel = level === 'All' ? true : c.level === level
      return matchText && matchLevel
    })
  }, [query, level])

  return (
    <section className="section">
      <div className="container max-w-6xl">
        <h1 className="section-title">Courses</h1>
        <div className="card p-4 mb-6 flex flex-col md:flex-row gap-3 md:items-center">
          <input
            type="search"
            placeholder="Search a course..."
            value={query}
            onChange={handleQuery}
            className="flex-1 rounded-xl px-3 py-2 border"
            aria-label="Search field"
          />
          <select value={level} onChange={handleLevel} className="rounded-xl px-3 py-2 border w-full md:w-auto" aria-label="Filter by level">
            <option>All</option>
            <option>Beginner</option>
            <option>Intermediate</option>
          </select>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {filtered.map((c, i) => <CourseCard key={i} {...c} />)}
        </div>
      </div>
    </section>
  )
}
