import Frame58 from "../assets/Frame 58.png"
import Frame59 from "../assets/Frame 59.png"

export default function Project({
  title,
  paragraphs,
  ctaLabel,
  githubLabel,
  projectLink,
  githubLink,
  mock,
}) {
  return (
    <section className="project">

      {/* Heading */}
      <h2 className="project-title">{title}</h2>

      {/* Image / Mockup */}
      <div className="project-image">
          <img src={mock} alt={title} className="project-mockup" />
      </div>

      {/* Paragraphs */}
      <div className="project-text">
        {paragraphs.map((text, index) => (
          <p key={index}>{text}</p>
        ))}
      </div>

      {/* Buttons */}
      <div className="project-buttons">
        <button className="primary-btn" onClick={() => window.open(projectLink, "_blank")}>{ctaLabel}</button>
        <button className="secondary-btn" onClick={() => window.open(githubLink, "_blank")} >{githubLabel}</button>
      </div>

    </section>
  );
}