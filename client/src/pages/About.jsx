import "./About.css";
import { Link } from "react-router";

function About() {
  return (
    <>
      <nav className="navbar">
        <h1>Speculative Project - ABOUT</h1>
        <div className="nav-links">
          <Link to="/homepage">HOMEPAGE</Link>
          <Link to="/illustrations">ILLUSTRATIONS</Link>
        </div>
      </nav>
    </>
  );
}
export default About;
