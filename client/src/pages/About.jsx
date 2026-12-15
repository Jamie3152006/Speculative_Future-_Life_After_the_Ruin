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
      <section className="main">
        <div className="main-wrapper">
          <p className="info info-1">
            In this speculative world, our reckless actions of disregarding the
            state of our planet's environment finally caught up to us, leading
            to the collapse of the modern world we know. However, this is not
            the total end of the whole world.
          </p>
          <p className="info">
            Instead, we humans morph into fish with legs as our new state of
            physical being. With that also comes the restructuring of our entire
            society. I reimagined the world to be one that is now mainly
            underwater, with only a few remaining parts of our past
            infrastructure still existing above water, hence, the need for us to
            biologically change to adapt. Along with our biology, our behavior
            also changes. Taking cue from octopi, the "people" of this world
            adopt many of their same behaviors; still intelligent, but now a lot
            less social and more independent, it is more female-centric, and
            most importantly, our sexual behavior now poses quite the danger. In
            this world, sexual activity for reproduction is the only sexual
            activity to take place. Once the children are safely delivered, the
            parents cease to exist. Their job to continue their population is
            done, and now they pass on to death.
          </p>
          <p className="info">
            All these social behavioral changes pose quite the unique image of
            how drastically different this world would be from our current one.
            It would change so many things in how daily life would look. I
            imagine in this world that centralized government would not be a
            thing, our lives would be a lot more separate and self-reliant. The
            female-centricity would also cause some major changes to society,
            offering an alternative view to our currently male-centric one.
            There are so many ideas to explore here in this speculative world,
            but I chose to hone in on the issue of how can we create a space for
            there to be familial and historical culture in a society where it
            seems impossible to?
          </p>
          <p className="info">
            This problem arises in this world when the children never really get
            to learn through their parents. There is no generational teaching or
            knowledge to be passed down, there is no sense of belonging that
            many of us are afforded by just being born into a family like we
            have in our world. To me, my culture and my background through my
            family is a big driver of all things I do in my life; to me, it is
            my foundation. In a world like this speculative one, I question, how
            does one build this foundation?
          </p>
          <p className="info">
            Taking inspiration from ancient civilizations and studying how they
            were able to leave behind much of their cultures, traditions and
            writing systems, I centered my project around the idea of symbolic
            artifacts. More specifically, I created a sculpture that has many
            carvings in it that acts like a arbitrary language to communicate
            the history of each holder of the object that would get passed down
            through generations. It acts like a totem in a way, a sacred object
            that represents family or lineage.
          </p>
          <p className="info">
            The visual language of the sculpture communicates that the holders
            of this object are living an aquatic lifestyle. I shaped it to have
            a slight semblance to coral reef, but also used rope due to its
            importance in fishing. I made the colors slightly brighter as I
            envision this overall speculative future to be more vibrant despite
            it seeming like "the end" for us in our current world. Even though
            the sculpture contains many bright colors, I wanted to make sure it
            looked stone-like and part of nature still, so there is some grey
            peeking through and speckles all throughout to represent that.
          </p>
          <p className="info last-info">
            I designed the look of the sculpture to be very rustic and seemingly
            shoddy, as I believe it will more accurately portray the idea that
            the "people" of this world, these fish with legs, would not be
            concerned about having a perfect sculpture, nor would I assume them
            all to be skilled craftsmen. 
            <img
              src="/drawings/fish_eye.PNG"
              alt="drawing of a fish eye with many bright colors"
              className="fish-eye"
            />
            It is meant to represent a sense of being, of improvisation, of
            personalness that looks different from generation to generation. The
            tactile experience and the meaning it holds far outweigh its looks.
          </p>
        </div>
      </section>
      <footer className="credits">
        <h1>Credits</h1>
        <p>
          The video clips of the disasters in the beginning were free stock
          videos taken off Youtube.
        </p>
        <p>
          Thank you to Madhumita Unnikrishnan for the sound design provided in
          the video using her Soundscape tool.
        </p>
      </footer>
    </>
  );
}
export default About;
