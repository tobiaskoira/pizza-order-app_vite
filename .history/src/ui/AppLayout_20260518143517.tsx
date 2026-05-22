import { Link } from "react-router-dom";
import Header from "./Header.tsx";
import {CartOver}

function AppLayout({ children }) {
  return (
    <>
      <Header />
      <main>{children}</main>
    </>
  );
}

export default AppLayout;