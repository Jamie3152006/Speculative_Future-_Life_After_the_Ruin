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
              <img src="/drawings/the_end.PNG" alt="drawing of people layind down at the end of their lives" />
              <img src="/drawings/environment.PNG" alt="drawing an underwater scenery" />
              <img src="/drawings/fish_eye.PNG" alt="drawing of a fish eye with many bright colors" />
              <img src="/drawings/scared.PNG" alt="drawing of a fish in front of a scared woman's face" />
              <img src="/drawings/transformation.PNG" alt="drawing of a person in a crawl position with a fish" />
              <img src="/drawings/orange_fish.PNG" alt="drawing of a orange fish with legs" />
              <img src="/drawings/olive_fish.PNG" alt="drawing of a olive green fish with legs" />
              <img src="/drawings/purple_fish.PNG" alt="drawing of a purple fish with legs" />
              <img src="/drawings/yellow_fish.PNG" alt="drawing of a yellow fish with legs" />
              <img src="/drawings/red_fish.PNG" alt="drawing of a red fish with legs carrying a arrow in its mouth" />
              <img src="/drawings/green_fish.PNG" alt="drawing of a green fish with legs carrying something in its mouth" />
              <img src="/drawings/lonely_fish.PNG" alt="drawing of a fish on a rock by itself" />
          </div>
        </div>
      </section>
    </>
  );
}
export default Illustrations;
