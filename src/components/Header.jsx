import { useState } from 'react'

const SECTIONS = [
  ['#projects', 'Projects'],
  ['#about', 'About'],
  ['#skills', 'Skills'],
  ['#education', 'Education'],
  ['#contact', 'Contact'],
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-base/95">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-5 py-4">
        <a href="#top" className="text-lg font-bold text-white">Rohan Kanaujia</a>
        <button
          type="button"
          className="cursor-pointer rounded-md border border-line px-3 py-1.5 text-white md:hidden"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="menu" className={`${open ? 'grid' : 'hidden'} w-full gap-1 pt-3 md:flex md:w-auto md:gap-7 md:pt-0`}>
          {SECTIONS.map(([href, label]) => (
            <a key={href} href={href} className="py-2 hover:text-white md:py-0" onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}
