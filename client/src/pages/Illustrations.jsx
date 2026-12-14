import "./Illustration.css";
import { Link } from "react-router";

function Illustrations() {
  return (
    <>
      <nav className="navbar">
        <h1>Speculative Project - ILLUSTRATIONS</h1>
        <div className="nav-links">
          <Link to="/homepage">HOMEPAGE</Link>
          <Link to="/about">ABOUT</Link>
        </div>
      </nav>
      <section className="main-body">
        <div className="gallery-container">
          <div className="gallery">
              <img src="/drawings/the_end.PNG" alt="" />
              <img src="/drawings/environment.PNG" alt="" />
              <img src="/drawings/yellow_fish.PNG" alt="" />
              <img src="/drawings/orange_fish.PNG" alt="" />
              <img src="/drawings/olive_fish.PNG" alt="" />
              <img src="/drawings/orange_fish.PNG" alt="" />
              <img src="/drawings/orange_fish.PNG" alt="" />
              <img src="/drawings/orange_fish.PNG" alt="" />
              <img src="/drawings/orange_fish.PNG" alt="" />
              <img src="/drawings/orange_fish.PNG" alt="" />
              <img src="/drawings/orange_fish.PNG" alt="" />
              <img src="/drawings/orange_fish.PNG" alt="" />
          </div>
        </div>
      </section>
    </>
  );
}
export default Illustrations;
