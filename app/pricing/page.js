export default function Pricing(){
  const plans = [
    {name: 'Starter', price: '₹24,000', features: ['1 channel (SEO or Ads)','Up to 2 campaigns','Monthly reporting']},
    {name: 'Growth', price: '₹59,000', features: ['Multi-channel','CRO experiments','Weekly sync']},
    {name: 'Enterprise', price: 'Custom', features: ['Dedicated squad','Advanced analytics','Custom KPIs']},
  ]
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-semibold mb-6">Pricing</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((p, i) => (
            <div key={i} className="p-6 bg-white rounded-lg shadow">
              <h3 className="text-xl font-semibold mb-2">{p.name}</h3>
              <div className="text-2xl font-bold mb-4">{p.price}</div>
              <ul className="text-sm text-gray-600 space-y-2 mb-4">
                {p.features.map((f, idx) => <li key={idx}>• {f}</li>)}
              </ul>
              <a href="/contact" className="inline-block bg-purple-600 text-white px-4 py-2 rounded">Choose plan</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
