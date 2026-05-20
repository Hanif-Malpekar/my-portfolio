import "./Skills.css";
import SkillCard from "./SkillCard";
import { FaHtml5, FaCss3Alt, FaJs, FaNode, FaGitAlt } from "react-icons/fa";
import { SiNextdotjs } from "react-icons/si";

export default function Skills() {
  return (
    <div className="skills dashed-box">
      <h2 className="skills-title">Skills</h2>

      <div className="skills-container">
        <SkillCard name="HTML" icon={<FaHtml5 />} />
        <SkillCard name="CSS" icon={<FaCss3Alt />} />
        <SkillCard name="JavaScript" icon={<FaJs />} />
        <SkillCard name="Node.js" icon={<FaNode />} />
        <SkillCard name="Next.js" icon={<SiNextdotjs />} />
        <SkillCard name="Git" icon={<FaGitAlt />} />
      </div>
    </div>
  );
}