import { links } from '../profile'

export default function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl items-end gap-8 px-5 pt-12 md:min-h-[calc(100svh-4.5rem)] md:grid-cols-[1.2fr_1fr] md:pt-0">
      <div className="self-center">
        <h1 className="text-5xl font-bold tracking-tight md:text-7xl">Rohan Kanaujia</h1>
        <p className="mt-4 text-2xl text-accent">Full Stack Developer</p>
        <p className="mt-4 max-w-md text-lg leading-relaxed">
          I build clean, scalable and user-friendly web applications that solve real-world problems.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="button button-main">View projects</a>
          <a href="#contact" className="button button-line">Contact me</a>
        </div>
        <p className="mt-6 flex gap-5">
          <a href={links.github} className="underline underline-offset-4 hover:text-white">GitHub</a>
          <a href={links.linkedin} className="underline underline-offset-4 hover:text-white">LinkedIn</a>
        </p>
      </div>
      <img
        src="/rohan.webp"
        alt="Rohan Kanaujia"
        width="900"
        height="900"
        className="mx-auto w-full max-w-xs md:max-w-none"
      />
    </section>
  )
}
