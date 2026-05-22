import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Home from "./ui/Home.tsx"
import Menu, {loader as menuLoader} from "./features/menu/Menu.tsx"
import <NotFound></NotFound> from "./ui/Error.tsx"

import CreateOrder from "./features/order/CreateOrder.tsx"
import Order from "./features/order/Order.tsx"
import AppLayout from "./ui/AppLayout.tsx"

const router = createBrowserRouter([
  {element: <AppLayout/>,
    errorElement: <NotFound/>,
    children:[
    {path: "/", element: <Home/> },
    {path: "/menu", element: <Menu/>, loader: menuLoader},
    {path: "*", element: <Error/>},
    {path: "/order", element: <CreateOrder/>},
    {path: "/order/:orderId", element: <Order/>}
  ]},


])
function App() {


  return (
    <RouterProvider router={router} />
  )
}

export default App
