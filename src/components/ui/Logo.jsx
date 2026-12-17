import logo from "../../assets/brand/logo.webp";
import winterLogo from "../../assets/brand/logo-winter.webp";
import { isWinter } from "../../utils/season";

export default function Logo({ className }) {
  return <img src={isWinter() ? winterLogo : logo} alt="Farzandim" className={className} />;
}
