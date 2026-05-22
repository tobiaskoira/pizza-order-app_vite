import { Link } from "react-router-dom";
import SearchOrder from "../features/order/SearchOder";
import Username from "../features/user/Username";
function Header() {
  return (
    <header className="flex items-center justify-between p-4 x-4 bg-yellow-100 uppercase border-b-2 border-yellow-500 ">
      <nav>
        <Link to="/" className="tracking-widest">Fast React Pizza Company</Link>
        <Link to="/menu">Menu</Link>
        <SearchOrder/>
        <Username/>
        <Link to="/order/new">Create Order</Link>
      </nav>
    </header>
  )
};

export default Header;