import "./Header.css";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

export default function Header() {
  return (
    <div className="header ">
      <div className="header-left">
        <img
          src="/images/profile.jpg"
          alt="profile"
          className="profile-img"
        />
      </div>

      <div className="header-right">
        <h1>
          Educator
            & 
          Developer
        </h1>

        <p className="subtitle">
          Bridging Mathematics, AI & Full Stack Development <br />
        </p>

        <div className="contact">
          <p><FaEnvelope /> accesshanif@gmail.com</p>
          <p><FaPhone /> +91 7302104757</p>
          <p><FaMapMarkerAlt /> Mumbai, India</p>
        </div>
      </div>
    </div>
  );
}