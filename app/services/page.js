export default function Services() {
  const list = [
    {title: 'SEO Services', items: ['Keyword research', 'On-page & technical SEO', 'Local SEO', 'Link building']},
    {title: 'PPC & Ads', items: ['Google & YouTube', 'Meta & LinkedIn', 'Retargeting', 'Landing page CRO']},
    {title: 'Social Media', items: ['Strategy & calendars', 'Campaigns & UGC', 'Community growth']},
    {title: 'Content Marketing', items: ['Blogs & whitepapers', 'Video & reels', 'Lead magnets']},
    {title: 'Branding & Design', items: ['Logo & identity', 'Ad creative', 'Brand systems']},
    {title: 'Website Development', items: ['WordPress/Shopify', 'Speed & accessibility', 'CRO']},
    {title: 'Analytics & Growth', items: ['GA4 setup', 'Funnel tracking', 'A/B testing']},
  ]
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-semibold mb-6">Services</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((s, i) => (
            <div key={i} className="p-6 bg-white rounded-lg shadow">
              <h3 className="font-semibold mb-3">{s.title}</h3>
              <ul className="text-sm text-gray-600 space-y-2">
                {s.items.map((it, idx) => <li key={idx}>• {it}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
