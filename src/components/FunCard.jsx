export default function FunCard({ tone, title, description, ctaLabel, emoji }) {
  return (
    <div className={`fun-card ${tone}`}>
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
        <button className="pill-btn">{ctaLabel} ↗</button>
      </div>
      <div className="fun-thumb">{emoji}</div>
    </div>
  );
}