import "./Hero.css";
const Hero = () => {
  return (
    <section className="hero-section">
      <div className="content">
        <div data-aos-duration="1000" data-aos="fade-right" className="fire">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1.5em"
            height="1.5em"
            viewBox="0 0 32 32"
          >
            <path d="M0 0h32v32H0z" fill="none" />
            <g fill="none">
              <path
                fill="#ff6723"
                d="M26 19.34c0 6.1-5.05 11.005-11.15 10.641c-6.269-.374-10.56-6.403-9.752-12.705c.489-3.833 2.286-7.12 4.242-9.67c.34-.445.689 3.136 1.038 2.742c.35-.405 3.594-6.019 4.722-7.991a.694.694 0 0 1 1.028-.213C18.394 3.854 26 10.277 26 19.34"
              />
              <path
                fill="#ffb02e"
                d="M23 21.851c0 4.042-3.519 7.291-7.799 7.144c-4.62-.156-7.788-4.384-7.11-8.739C9.07 14.012 15.48 10 15.48 10S23 14.707 23 21.851"
              />
            </g>
          </svg>
          <p>Don't miss limited-time savings:</p>
          <span>Savings 20%</span>
        </div>
        <h1 data-aos="fade-right" data-aos-duration="1000">
          Everything for Your Site to Succeed
        </h1>
        <ul data-aos="fade-right" data-aos-duration="1000">
          <li>
            <a href="#">Image from</a>
          </li>
          <li>
            <a className="two" href="#">
              Freepik
            </a>
          </li>
        </ul>
        <div data-aos="fade-up" data-aos-duration="1000" className="btn">
          <button>Get Started</button>
          <div className="heg">
            <p>Starting at only</p>
            <span>$4.75/mo*</span>
          </div>
        </div>
      </div>
      <div className="image-hero">
        <img data-aos="fade-up-left" data-aos-duration="1000" src="../src/assets/website-min.png" alt="" />
      </div>
    </section>
  );
};

export default Hero;
