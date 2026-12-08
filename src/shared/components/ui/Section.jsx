import './Section.css'

export function Section({ children, id, labelledBy }) {
  return (
    <section id={id} className="section" aria-labelledby={labelledBy}>
      {children}
    </section>
  )
}
