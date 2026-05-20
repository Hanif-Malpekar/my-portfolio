export default function ExperienceCard({ years, title, desc }) {
  return (
    <div className="exp-card">
      <div className="exp-years">
        <h2>{years}</h2>
        <p>YEARS</p>
      </div>

      <div className="exp-info">
        <h3>{title}</h3>
        <p>{desc}</p>
      </div>
    </div>
  );
}