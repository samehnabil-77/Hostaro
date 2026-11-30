import "./Navbar.css";
const Navbar = () => {
  return (
    <nav>
      <a href="#">
        <img src="../src/assets/logo-hostig.png" alt="Hostaro" />
      </a>
      <ul>
        <li>
            <a href="#">Home</a>
        </li>
        <li>
            <a href="#">Pages</a>
        </li>
        <li>
            <a href="#">Contact</a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
