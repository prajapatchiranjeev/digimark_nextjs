export default function CaseStudies() {
  const studies = [
    {title: 'Fintech: 230% organic growth', bullets: ['+230% organic traffic','98 top-3 keywords','CAC down 32%']},
    {title: 'D2C: 4.8x ROAS in 60 days', bullets: ['4.8x blended ROAS','CPA down 41%','+63% repeat buyers']},
    {title: 'SaaS: 3x demo requests', bullets: ['3x demo volume','Lead quality +52%','Bounce rate -28%']},
  ]
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-semibold mb-6">Case Studies</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {studies.map((s, i) => (
            <div key={i} className="p-6 bg-white rounded-lg shadow">
              <h3 className="font-semibold mb-2">{s.title}</h3>
              <ul className="text-sm text-gray-600 space-y-2">
                {s.bullets.map((b, idx) => <li key={idx}>• {b}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
