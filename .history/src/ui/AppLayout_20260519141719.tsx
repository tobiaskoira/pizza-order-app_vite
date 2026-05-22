import { Link, Outlet, useNavigation } from "react-router-dom";
import Header from "./Header.tsx";
import CartOverview from "../features/cart/CartOverview.tsx";
import Loader from "./Loader.jsx";

function AppLayout() {
    const navigation = useNavigation();
    const isPending = navigation.state === 'loading';
  return (
    <div className="grid min-h-screen grid-rows-[auto_1fr_auto] gap-4 text-stone-800">
        {isPending && <Loader/>}
      <Header />
      <div className="">      
      <main className="overflow-scroll max-w-3xl mx-auto">
      <Outlet />
      </main></div>

      <CartOverview />
    </div>
  );
}

export default AppLayout;