import { Link, Outlet } from "react-router-dom";
import Header from "./Header.tsx";
import CartOverview, {CartOverview} from "../features/cart/CartOverview.tsx";

function AppLayout({ children }) {
  return (
    <div>
      <Header />
      <main><h1>test</h1>
      <Outlet />
      </main>
      <CartOverview />
    </div>
  );
}

export default AppLayout;