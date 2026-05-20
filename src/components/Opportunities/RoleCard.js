import { FaLaptopCode } from "react-icons/fa";

export default function RoleCard({ role }) {
  return (
    <div className="role-card">
      <FaLaptopCode />
      <h3>{role}</h3>
    </div>
  );
}