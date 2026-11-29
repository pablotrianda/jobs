export default function Header() {
  const links = [
    { href: '#kairos', label: 'Producto' },
    { href: '#proyectos', label: 'Proyectos' },
    { href: '#proceso', label: 'Proceso' },
    { href: '/blog', label: 'Blog' },
  ]

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#FBFAF5]/90 backdrop-blur border-b border-[#D9D6C6]">
      <div className="flex items-center justify-between px-6 md:px-12 lg:px-24 h-20">
        <a href="#" aria-label="ptrianda, inicio" className="font-display font-bold uppercase leading-[0.9] tracking-tighter text-[#111111] text-xl">
          ptri<br />anda
          <span className="inline-block w-2 h-2 bg-[#111111] ml-1" />
        </a>
        <nav className="flex items-center gap-8 text-sm font-medium text-[#111111]">
          {links.map((l) => (
            <a key={l.href} href={l.href} className={`${l.label === 'Blog' ? 'inline' : 'hidden md:inline'} hover:underline decoration-[#FFD84A] decoration-2 underline-offset-4`}>
              {l.label}
            </a>
          ))}
          <a href="#contacto" className="inline-flex items-center px-5 py-2.5 rounded-full bg-[#111111] text-white hover:bg-[#2A2A2A] transition-colors">
            Escribime
          </a>
        </nav>
      </div>
    </header>
  )
}
