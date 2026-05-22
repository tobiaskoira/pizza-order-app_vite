import { Link } from "react-router-dom";
import Header from "./Header.tsx";
import {Car}

function AppLayout({ children }) {
  return (
    <>
      <Header />
      <main>{children}</main>
    </>
  );
}

export default AppLayout;