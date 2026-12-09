import "./SectionHeading.css";

export function SectionHeading({ id, eyebrow, title, description, level = 2 }) {
  const Heading = `h${Math.min(6, Math.max(1, level))}`;

  return (
    <div className="section-heading">
      {eyebrow && <p className="section-heading__eyebrow">{eyebrow}</p>}
      <Heading id={id}>{title}</Heading>
      {description && (
        <p className="section-heading__description">{description}</p>
      )}
    </div>
  );
}
