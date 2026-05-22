import { Link } from "react-router-dom";
import SearchOrder from "../features/order/SearchOder";
function Header() {
  return (
    <header className="bg-yellow-100 p-4 mb-8 uppercase">
      <nav>
        <Link to="/" className="tracking-widest">Fast React Pizza Company</Link>
        <Link to="/menu">Menu</Link>
        <SearchOrder/>
        <Us
        <Link to="/order/new">Create Order</Link>
      </nav>
    </header>
  )
};

export default Header;