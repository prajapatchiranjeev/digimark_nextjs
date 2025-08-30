import '../styles/globals.css'

export const metadata = {
  title: 'DigiMark – Digital Marketing Services',
  description: 'Grow your business with smart digital marketing strategies.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800 min-h-screen">
        <header className="sticky top-0 bg-white/90 backdrop-blur z-50 border-b">
          <div className="max-w-7xl mx-auto flex items-center justify-between p-4">
            <a href="/" className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-md bg-gradient-to-r from-purple-600 to-blue-500"/>
              <span className="font-semibold text-lg text-purple-600">DigiMark</span>
            </a>
            <nav className="hidden md:flex items-center gap-6 text-sm">
              <a href="/services" className="hover:text-purple-600">Services</a>
              <a href="/case-studies" className="hover:text-purple-600">Case Studies</a>
              <a href="/pricing" className="hover:text-purple-600">Pricing</a>
              <a href="/blog" className="hover:text-purple-600">Blog</a>
              <a href="/contact" className="hover:text-purple-600">Contact</a>
            </nav>
            <div className="flex items-center gap-3">
              <a href="/contact" className="text-sm px-4 py-2 rounded-md border">Book a call</a>
              <a href="/contact" className="text-sm bg-purple-600 text-white px-4 py-2 rounded-md">Free Audit</a>
            </div>
          </div>
        </header>
        <main>{children}</main>
        <footer className="bg-gray-900 text-white text-center py-8 mt-12">
          <div className="max-w-7xl mx-auto px-4">
            <div className="mb-3">DigiMark — Data-driven marketing for ambitious brands.</div>
            <div className="text-sm opacity-70">© 2025 DigiMark. All rights reserved.</div>
          </div>
        </footer>
      </body>
    </html>
)
}
