import "./project-placeholder.css";

export function ProjectPlaceholder({ number }: { number: string }) {
  return (
    <div className="project-placeholder" data-tone={(Number(number) - 1) % 3} aria-hidden="true">
      <span className="project-placeholder__title">Project<br />preview</span>
      <span className="project-placeholder__status">Temporary preview</span>
      <span className="project-placeholder__number">{number}</span>
    </div>
  );
}
