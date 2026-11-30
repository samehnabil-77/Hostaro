import "./Support.css";
export default function Support() {
  return (
    <section className="support">
      <div className="continer">
        <img data-aos="fade-right" data-aos-duration="1000" src="../src/assets/end.png" />
        <div data-aos="fade-left" data-aos-duration="1000" className="content-support">
          <h2>24/7/365 Support</h2>
          <p>
            Sample text. Click to select the Text Element. Duis aute irure dolor
            in reprehenderit in voluptate velit esse cillum dolore eu fugiat
            nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt
            in culpa qui officia deserunt mollit anim id est laborum
          </p>
          <ul>
            <p>Image from </p>
            <li>
              <a href="#">Freepik</a>
            </li>
          </ul>
          <button>Get Started</button>
        </div>
      </div>
    </section>
  );
}
