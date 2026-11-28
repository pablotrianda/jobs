import { useEffect, useState } from 'react'

export default function Hero() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setTimeout(() => setVisible(true), 100)
  }, [])

  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 pt-40 pb-32 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="hidden lg:flex absolute right-12 xl:right-24 top-1/2 -translate-y-1/2 w-80 xl:w-96 aspect-square rounded-3xl bg-[#FFD84A] items-center justify-center"
      >
        <div className="font-display font-bold uppercase leading-[0.9] tracking-tighter text-[#111111] text-7xl xl:text-8xl">
          ptri<br />anda
          <span className="inline-block w-5 h-5 xl:w-6 xl:h-6 bg-[#111111] ml-2" />
        </div>
      </div>

      <div
        className={`relative transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        <span className="inline-block px-3 py-1.5 text-xs font-semibold tracking-widest uppercase bg-[#FFD84A] text-[#111111] rounded-md mb-10">
          Desarrollo de software a medida
        </span>

        <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#111111] mb-10 max-w-4xl leading-[1.1]">
          Software <span className="bg-[#FFD84A] px-2 md:px-3 box-decoration-clone">a medida</span> para consultorios y clínicas.
        </h1>

        <p className="text-xl md:text-2xl text-[#55554F] max-w-2xl mb-14 leading-relaxed">
          Si tenés una idea o un sistema que quedó chico, te ayudo a convertirlo en una solución escalable y eficiente.
        </p>

        <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8">
          <a
            href="mailto:pablotrianda@gmail.com"
            className="inline-flex items-center justify-center px-8 py-4 text-sm font-semibold text-white bg-[#111111] rounded-full hover:bg-[#2A2A2A] transition-colors duration-300 tracking-wide"
          >
            Escribime
          </a>
          <a
            href="#kairos"
            className="inline-flex items-center justify-center text-sm font-semibold text-[#111111] underline decoration-[#FFD84A] decoration-[3px] underline-offset-4 hover:bg-[#FFD84A] transition-colors px-1"
          >
            Ver trabajo →
          </a>
        </div>
      </div>
    </section>
  )
}
