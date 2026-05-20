import "./Journey.css";
import JourneyItem from "./JourneyItem";

export default function Journey() {
  return (
    <div className="journey dashed-box">
      <h2 className="journey-title">My Journey</h2>

      <div className="journey-container">
        <JourneyItem
          year="2015 - 2025"
          title="Mathematics Teacher"
          desc="10 years of teaching experience with strong problem-solving skills."
        />

        <JourneyItem
          year="2025"
          title="AI Learning"
          desc="Started working with AI concepts and real-world applications."
        />

        <JourneyItem
          year="2026"
          title="Web Development"
          desc="Learning HTML, CSS, JavaScript and Next.js."
        />

        <JourneyItem
          year="Next"
          title="Future Goal"
          desc="Become a Full Stack Developer using Node.js."
        />
      </div>
    </div>
  );
}