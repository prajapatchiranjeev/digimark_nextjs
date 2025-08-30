export default function Blog(){
  const posts = ['Top 10 Digital Marketing Trends 2025','SEO vs Paid Ads: Finding the Right Mix','30-Day E-commerce Conversion Sprint']
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-semibold mb-6">Insights</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((p, i) => (
            <article key={i} className="p-6 bg-white rounded-lg shadow">
              <h3 className="font-semibold mb-2">{p}</h3>
              <p className="text-sm text-gray-600">Short preview of the article and why it matters to your business.</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
