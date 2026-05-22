import { Link } from "react-router-dom";
import SearchOrder from "../features/order/SearchOder";
function Header() {
  return (
    <header cla
    >
      <nav>
        <Link to="/">Fast React Pizza Company</Link>
        <Link to="/menu">Menu</Link>
        <SearchOrder/>
        <Link to="/order/new">Create Order</Link>
      </nav>
    </header>
  )
};

export default Header;