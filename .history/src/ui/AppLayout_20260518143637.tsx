import { Link } from "react-router-dom";
import Header from "./Header.tsx";
import {CartOverview} from "../features/cart/CartOverview.tsx";

function AppLayout({ children }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <CartOverview />
    </>
  );
}

export default AppLayout;