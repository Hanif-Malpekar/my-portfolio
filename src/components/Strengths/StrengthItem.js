import { FaCheckCircle } from "react-icons/fa";

export default function StrengthItem({ text }) {
  return (
    <div className="strength-item">
      <p><FaCheckCircle /> {text}</p>
    </div>
  );
}