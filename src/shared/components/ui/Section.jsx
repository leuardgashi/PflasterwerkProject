import "./Section.css";

export function Section({ children, id, labelledBy, className = "" }) {
  return (
    <section
      id={id}
      className={`section ${className}`.trim()}
      aria-labelledby={labelledBy}
    >
      {children}
    </section>
  );
}
