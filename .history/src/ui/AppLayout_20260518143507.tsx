import { Link } from "react-router-dom";
import Header from "./Header.tsx";
import {}

function AppLayout({ children }) {
  return (
    <>
      <Header />
      <main>{children}</main>
    </>
  );
}

export default AppLayout;