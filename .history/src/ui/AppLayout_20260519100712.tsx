import { Link, Outlet, useNavigation } from "react-router-dom";
import Header from "./Header.tsx";
import CartOverview from "../features/cart/CartOverview.tsx";

function AppLayout() {
    const navigation = useNavigation();
    const isPending = navigation.state === 'loading';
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