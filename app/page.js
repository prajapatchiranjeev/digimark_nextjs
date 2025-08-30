export default function Home() {
  return (
    <section className="bg-gradient-to-r from-purple-600 to-blue-500 text-white text-center py-24">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Grow Smarter, Scale Faster with Proven Digital Marketing</h1>
        <p className="mb-6 max-w-2xl mx-auto">We combine strategy, creativity and data to deliver measurable growth across SEO, Paid Ads, Social and Content.</p>
        <div className="flex justify-center gap-4">
          <a href="/pricing" className="bg-white text-purple-600 px-5 py-3 rounded-lg font-semibold">See pricing</a>
          <a href="/case-studies" className="border border-white px-5 py-3 rounded-lg">View results</a>
        </div>
      </div>
    </section>
  )
}
