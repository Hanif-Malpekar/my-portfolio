import "./Strengths.css";
import StrengthItem from "./StrengthItem";

export default function Strengths() {
  return (
    <div className="strengths dashed-box">
      <h2 className="strengths-title">What I Bring</h2>

      <div className="strengths-container">
        <StrengthItem text="Strong Analytical Thinking" />
        <StrengthItem text="10 Years Teaching Experience" />
        <StrengthItem text="Quick Learner in Technology" />
        <StrengthItem text="Problem Solving Mindset" />
        <StrengthItem text="Passion for AI & Development" />
      </div>
    </div>
  );
}