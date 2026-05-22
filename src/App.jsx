import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Home from "./ui/Home.tsx"
import Menu, {loader as menuLoader} from "./features/menu/Menu.tsx"
import Error from "./ui/Error.tsx"
import Cart from "./features/cart/Cart.tsx"
import CreateOrder, {action as createOrderAction} from "./features/order/CreateOrder.tsx"
import Order, {loader as orderLoader} from "./features/order/Order.tsx"
import AppLayout from "./ui/AppLayout.tsx"

const router = createBrowserRouter([
  {element: <AppLayout/>,

    children:[
    {path: "/", element: <Home/> },
    {path: "/cart", element: <Cart/>, errorElement: <Error/>,},
    {path: "/menu", element: <Menu/>, loader: menuLoader, errorElement: <Error/>,},
    {path: "*", element: <Error/>},
    {path: "/order/new", element: <CreateOrder/>, action: createOrderAction, errorElement: <Error/>,},
    {path: "/order/:orderId", element: <Order/>, loader: orderLoader, errorElement: <Error/>,}
  ]},


])
function App() {


  return (
    <RouterProvider router={router} />
  )
}

export default App
