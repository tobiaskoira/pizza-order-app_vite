import { createBrowserRouter } from "react-router-dom"
import Home from "./ui/Home.tsx"
import Menu from "./features/menu/Menu.tsx"

const router = createBrowserRouter([
  {path: "/", element: <Home/> },
  {path: "/menu", element: <Menu/>},
  {path: "*", element: <E>}
])
function App() {


  return (
    <router.Provider router={router} />
  )
}

export default App
