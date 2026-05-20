import { FaArrowRight } from "react-icons/fa";

export default function JourneyItem({ year, title, desc }) {
  return (
    <div className="journey-item">
      <div className="journey-year">{year}</div>

      <div className="journey-content">
        <h3><FaArrowRight /> {title}</h3>
        <p>{desc}</p>
      </div>
    </div>
  );
}