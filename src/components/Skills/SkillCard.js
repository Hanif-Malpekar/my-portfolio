export default function SkillCard({ name, icon }) {
  return (
    <div className="skill-card">
      <div className="skill-icon">{icon}</div>
      <p>{name}</p>
    </div>
  );
}