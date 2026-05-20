import "./Opportunities.css";
import RoleCard from "./RoleCard";

export default function Opportunities() {
  return (
    <div className="opportunities dashed-box">
      <h2 className="opportunities-title">Opportunities</h2>

      <div className="opportunities-container">
        <RoleCard role="Frontend Developer" />
        <RoleCard role="Backend Developer" />
        <RoleCard role="Full Stack Developer" />
      </div>
    </div>
  );
}