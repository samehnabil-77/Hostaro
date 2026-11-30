import "./Hosting.css";
export default function Hosting() {
  return (
    <main>
      <h2 data-aos="zoom-in" data-aos-duration="1500" data-aos-delay="200">Pick your perfect web hosting plan</h2>
      <div data-aos="fade-up" data-aos-duration="1500" data-aos-delay="200" className="container">
        <div className="cart">
          <img className="one" src="../src/assets/1.png" />
          <h3>Maximum Performance</h3>
          <p>Sample text. Click to select the Text Element.</p>
          <img className="image-two" src="../src/assets/row.png" />
        </div>
        <div className="cart">
          <img className="one" src="../src/assets/2.png" />
          <h3>Fully Secure Data Centers</h3>
          <p>Sample text. Click to select the Text Element.</p>
          <img className="image-two" src="../src/assets/row.png" />
        </div>
        <div className="cart">
          <img className="one" src="../src/assets/3.png" />
          <h3>DDos Attack Prevention</h3>
          <p>Sample text. Click to select the Text Element.</p>
          <img className="image-two" src="../src/assets/row.png" />
        </div>
        <div className="cart">
          <img className="one" src="../src/assets/4.png" />
          <h3>Get Unmetered Bandwidth</h3>
          <p>Sample text. Click to select the Text Element.</p>
          <img className="image-two" src="../src/assets/row.png" />
        </div>
      </div>
    </main>
  );
}
