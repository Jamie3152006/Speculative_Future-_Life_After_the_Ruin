import "./Illustration.css";
import { Link } from "react-router";

function Illustrations() {
  return (
    <>
      <nav className="navbar">
        <h1>Speculative Project</h1>
        <div className="nav-links">
          <Link to="/homepage">HOMEPAGE</Link>
          <Link to="/about">ABOUT</Link>
        </div>
      </nav>
    </>
  );
}
export default Illustrations;
