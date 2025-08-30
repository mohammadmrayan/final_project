export default function FeatureStrip() {
  const items = [
    { title: 'Expert Instructors', text: 'Top tutors with real-world experience.' },
    { title: 'Certificates', text: 'Get a certificate for every course.' },
    { title: 'Lifetime Access', text: 'Learn at your own pace.' },
  ]
  return (
    <section className="border-y bg-white">
      <div className="container max-w-6xl grid md:grid-cols-3 gap-6 py-8">
        {items.map((it, i)=> (
          <div key={i} className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center font-extrabold text-primary-700">{i+1}</div>
            <div>
              <h4 className="font-bold text-gray-900">{it.title}</h4>
              <p className="text-gray-600 text-sm mt-1">{it.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
