import { Link } from "react-router-dom";
function Header() {
  return (
    <header>
      <nav>
        <Link to="/">Fast React</Link>
        <Link to="/menu">Menu</Link>
      </nav>
    </header>
  )
};

export default Header;