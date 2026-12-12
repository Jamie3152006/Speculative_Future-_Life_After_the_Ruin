import { useEffect, useRef } from "react";
import { Link } from "react-router";
import ThreeScene from "../components/ThreeScene";
import "./Homepage.css";

function Home() {
  const pageRef = useRef(null);

  // Simple scroll-based parallax
  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    let frame;

    const handleScroll = () => {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        const layers = page.querySelectorAll(".parallax");

        layers.forEach((layer) => {
          const speed = Number(layer.dataset.speed || 0.05);
          const movement = window.scrollY * speed;

          layer.style.setProperty("--shift", `${movement}px`);
        });
      });
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <main className="ocean-page" ref={pageRef}>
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
        <div
          className="floating-shape shape-one parallax"
          data-speed="0.1"
        ></div>

        {/* Floating bubbles */}
        <div className="bubbles parallax" data-speed="0.12">
          {Array.from({ length: 18 }).map((_, i) => (
            <span
              key={i}
              className="bubble"
              style={{
                left: `${10 + ((i * 17) % 80)}%`,
                animationDelay: `${(i % 7) * -1.2}s`,
                animationDuration: `${5 + (i % 5)}s`,
              }}
            />
          ))}
        </div>

        {/* Main typography */}
        <div className="hero-content">
          <div className="hero-container">
            <h1 className="hero-title">
              <span>LIFE</span>
              <span>AFTER</span>
              <span>THE RUIN</span>
            </h1>
          </div>
          <p id="tagline"><em>How do we go on?</em></p>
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
          slowly disappeared beneath the water. Our lives have slowy reacclimated to this new environment. While there are still some structures that exist above the water, rarely do we venture out from our new home in the water. 
        </p>
      </section>

      {/* NEW LIFE */}
      <section className="ocean-section new-life">
        <div
          className="floating-shape shape-two parallax"
          data-speed="0.1"
        ></div>
        <div
          className="floating-shape shape-three parallax"
          data-speed="0.04"
        ></div>

        <h2 className="section-title handwritten">
          We are now
          <br />
          changed.
        </h2>

        <p className="section-copy">
          The human race as we once knew it is gone. In the post-Homo sapiens world, we are now <em>fish with legs.</em> A creature that once existed in our early stages of evolution has now made a reappearance.
        </p>
        <div className="model-section">
          <p>Click on the Different Markings</p>
          <ThreeScene modelUrl="/model/model.glb" />
        </div>
      </section>

      {/* ocean floor */}
      <section className="ocean-section ocean-floor">
        <h2 className="section-title">
          Welcome
          <br />
          below.
        </h2>

        <p className="section-copy">
          A new civilization. A different way of living. An entirely different
          world.
        </p>
      </section>

      <div className="bubbles parallax" data-speed="0.02">
        {Array.from({ length: 128 }).map((_, i) => (
          <span
            key={i}
            className="bubble"
            style={{
              left: `${10 + ((i * 17) % 80)}%`,
              animationDelay: `${(i % 7) * -1.2}s`,
              animationDuration: `${5 + (i % 5)}s`,
            }}
          />
        ))}
      </div>
    </main>
  );
}

export default Home;
