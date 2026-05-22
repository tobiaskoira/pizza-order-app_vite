import { createBrowserRouter } from "react-router-dom"
import Home from "./ui/Home.tsx"
import Menu from "./features/menu/Menu.tsx"
import Error from "./ui/Error.tsx"
import Cart from "./features/cart/Cart.tsx"
import

const router = createBrowserRouter([
  {path: "/", element: <Home/> },
  {path: "/menu", element: <Menu/>},
  {path: "*", element: <Error/>},
  {path: "/cart", element: <Cart/>},
  {path: "/order", element: <CreateOrder/>},

])
function App() {


  return (
    <router.Provider router={router} />
  )
}

export default App
