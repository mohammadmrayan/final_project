import Hero from '../components/Hero'
import FeatureStrip from '../components/FeatureStrip'
import CourseCard from '../components/CourseCard'

const courses = [
  { title: 'Intro to React', img: '/assets/pexels-karolina-grabowska-5882683.jpg' },
  { title: 'JavaScript Essentials', img: '/assets/pexels-olia-danilevich-4974912-1024x682.jpg' },
  { title: 'CSS Mastery', img: '/assets/pexels-tiia-pakk-4350767.jpg' },
]

export default function Home() {
  return (
    <>
      <Hero />
      <FeatureStrip />
      <section className="section">
        <div className="container max-w-6xl">
          <h2 className="section-title">Latest courses</h2>
          <p className="section-subtitle">Pick from the most in‑demand topics</p>
          <div className="grid md:grid-cols-3 gap-6">
            {courses.map((c, i) => <CourseCard key={i} {...c} />)}
          </div>
        </div>
      </section>
    </>
  )
}
