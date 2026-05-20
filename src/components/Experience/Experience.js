import "./Experience.css";
import ExperienceCard from "./ExperienceCard";

export default function Experience() {
  return (
    <div className="experience dashed-box">
      <h2 className="exp-title">Experience</h2>

      <div className="exp-container">
        <ExperienceCard
          years="10"
          title="Mathematics Teacher"
          desc="Teaching Mathematics to students of various levels. Expertise in problem solving and logical reasoning."
        />

        <ExperienceCard
          years="1"
          title="AI Experience"
          desc="Hands-on experience in AI concepts, machine learning basics and building AI-based projects."
        />
      </div>
    </div>
  );
}