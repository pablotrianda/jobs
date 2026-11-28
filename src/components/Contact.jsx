import { useEffect, useState } from 'react'

export default function Contact() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('contacto')
      if (element) {
        const rect = element.getBoundingClientRect()
        if (rect.top < window.innerHeight * 0.8) {
          setVisible(true)
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section id="contacto" className="py-32 px-6 md:px-12 lg:px-24 bg-[#111111] text-white">
      <div className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <h2 className="text-sm font-semibold tracking-wider uppercase text-[#A8A89F] mb-5">
          Contacto
        </h2>

        <p className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-6 max-w-3xl leading-[1.1]">
          ¿Tenés una idea o un sistema que quedó chico?
        </p>

        <p className="text-xl text-[#C9C9C0] mb-10 max-w-xl">
          Te ayudo a convertirlo en una solución escalable y eficiente.
        </p>

        <a
          href="mailto:pablotrianda@gmail.com"
          className="inline-flex items-center gap-2 px-8 py-4 text-sm font-semibold text-[#111111] bg-[#FFD84A] rounded-full hover:bg-[#F5C92B] transition-colors duration-300 tracking-wide"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          Escribime
        </a>

        <footer className="mt-24 pt-8 border-t border-[#2A2A2A]">
          <p className="text-sm text-[#A8A89F]">
            © {new Date().getFullYear()} ptrianda · Kerux. Desarrollo de software a medida. · <a href="/blog" className="underline decoration-[#FFD84A] decoration-2 underline-offset-4 hover:text-white">Blog</a>
          </p>
        </footer>
      </div>
    </section>
  )
}
