export default function Contact(){
  return (
    <section className="py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-semibold mb-4">Book a free strategy call</h2>
        <p className="text-sm text-gray-600 mb-6">Tell us about your goals and we'll propose a custom roadmap.</p>
        <form className="grid gap-4">
          <input className="p-3 border rounded" placeholder="Your name" />
          <input className="p-3 border rounded" placeholder="Email" type="email" />
          <input className="p-3 border rounded" placeholder="Phone" />
          <textarea className="p-3 border rounded h-32" placeholder="What are you trying to achieve?"></textarea>
          <button className="bg-purple-600 text-white px-4 py-2 rounded">Send inquiry</button>
        </form>
      </div>
    </section>
  )
}
