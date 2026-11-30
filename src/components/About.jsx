import "./About.css";

export default function About() {
  return (
    <section className="hestory">
      <div
        data-aos="fade-down"
        data-aos-duration="1000"
        data-aos-delay="200"
        className="up"
      >
        <div className="experience">
          <h2>20+ Years Experience</h2>
          <p>
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
            nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit
          </p>
          <button>Get Started</button>
        </div>
      </div>
      <div data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200" className="up-two">
        <div className="we-are">
          <h2>Who We Are</h2>
          <p>
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
            nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit
          </p>
          <button>Get Started</button>
        </div>
      </div>
    </section>
  );
}
