export default function Section({ id, title, children }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-16 md:py-24">
      <h2 className="mb-8 text-3xl font-bold md:text-4xl">{title}</h2>
      {children}
    </section>
  )
}
