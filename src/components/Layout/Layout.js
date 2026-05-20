import "./Layout.css";
import LeftHalf from "../LeftHalf/LeftHalf";
import RightHalf from "../RightHalf/RightHalf";

export default function Layout() {
  return (
    <div className="container">
      <div className="left">
        <LeftHalf />
      </div>

      <div className="right">
        <RightHalf />
      </div>
    </div>
  );
}