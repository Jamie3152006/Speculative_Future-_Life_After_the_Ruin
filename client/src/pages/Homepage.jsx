import { Link } from "react-router";
import ThreeScene from "../components/ThreeScene";
import "./Homepage.css";

function Home() {
  return (
    <main className="ocean-page">
      {/* navigation */}
      <nav className="navbar">
        <h1>Speculative Project</h1>
        <div className="nav-links">
          <Link to="/about">ABOUT</Link>
          <Link to="/illustrations">ILLUSTRATIONS</Link>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-background"></div>
        <div className="floating-shape shape-one" data-speed="0.1"></div>

        {/* landing page */}
        <div className="hero-content">
          <div className="hero-container">
            <h1 className="hero-title">
              <span>LIFE</span>
              <span>AFTER</span>
              <span>THE RUIN</span>
            </h1>
          </div>
          <p id="tagline">
            <em>How do we go on?</em>
          </p>
        </div>

        <div className="vertical-note">By Jamie Zheng</div>
        <div className="vertical-note date">2026</div>
      </section>

      {/* descending */}
      <section className="ocean-section descent" id="descent">
        <h2 className="section-title">
          What remains
          <br />
          of the world?
        </h2>

        <p className="section-copy">
          The surface has become a distant memory. The things we once knew have
          slowly disappeared beneath the water. Our lives have slowy
          reacclimated to this new environment. While there are still some
          structures that exist above the water, rarely do we venture out from
          our new home in the water.
        </p>
      </section>

      {/* new life */}
      <section className="ocean-section new-life">
        <div className="floating-shape shape-two" data-speed="0.1"></div>

        <h2 className="section-title handwritten">
          We are now
          <br />
          changed.
        </h2>

        <p className="section-copy">
          The human race as we once knew it is gone. In the post-Homo sapiens
          world, we are now <em>fish with legs.</em> A creature that once
          existed in our early stages of evolution has now made a reappearance.
          Through this physical regression we restructured ourselves to adapt once again.
        </p>
      </section>

      {/* new habits */}
      <section className="ocean-section new-habits">
        <img
          src="/drawings/blurred/blurry-fish1.png"
          alt="blurred silhouette of a fish"
          className="fish fish1"
        />
        <div className="floating-shape shape-three" data-speed="0.04"></div>
        <h2 className="section-title handwritten">
          New Habits
          <br />
          emerge.
        </h2>
        <p className="section-copy text-break">
          As our bodies changed, so did our societal habits. We took on
          behaviors similar to that of octopi; we became more individualistic,
          living a life of solitude and self-sustenance, alone until it comes
          time to reproduce. To mate and reproduce in this new world is the
          ultimate sacrifice, as it means giving up your life to sustain the
          population. Not long after the birth of the child, the parent is gone.
        </p>
        <p className="section-copy text-break">
          In this abscene, there is a distinct lack of generational knowledge,
          culture, and sense of relational kin. How does one continue to live
          contently when there is no foundational background to help the sense
          of self?
        </p>
        <p className="section-copy text-break">
          Thus began this ritual. Before a person passes away, they leave behind
          a symbol carved into a this artifact, a totem of sorts, for the next
          generation, representing who they were in life. These symbols act as a
          sense of remembrance and community in a world where such things are no
          longer so easily afforded.
        </p>

        <div className="model-section">
          <p>Interact with the Model and Click on the Different Markings</p>
          <ThreeScene modelUrl="/model/model.glb" />
        </div>
        <img
          src="/drawings/blurred/blurry-fish2.png"
          alt="blurred silhouette of a fish"
          className="fish fish2"
        />
      </section>

      {/* ocean floor */}
      <section className="ocean-section ocean-floor">
        <h2 className="section-title">
          Welcome
          <br />
          below.
        </h2>

        <img
          src="/drawings/blurred/blurry-fish3.png"
          alt="blurred silhouette of a fish"
          className="fish fish3"
        />

        <p className="section-copy">
          A new civilization. A different way of living. An entirely different
          world.
        </p>

        <Link to="/illustrations" className="illustration-link">
          ILLUSTRATIONS
        </Link>
      </section>

      <div className="bubbles">
        {Array.from({ length: 200 }).map((_, i) => {
          const depth = Math.sqrt((i + 0.5) / 200); //0 = top, 1 = floor
          return (
            <>
              <span
                key={i}
                className="bubble"
                style={{
                  left: `${(i * 61.8) % 100}%`,
                  top: `calc(${depth * 100}% + ${depth * 80}vh)`,
                  animationDelay: `${-((i * 0.73) % 9)}s`,
                  animationDuration: `${5 + (i % 5)}s`,
                }}
              />
            </>
          );
        })}
      </div>
    </main>
  );
}

export default Home;
