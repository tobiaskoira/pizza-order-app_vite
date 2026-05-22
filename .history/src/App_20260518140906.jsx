import { createBrowserRouter } from "react-router-dom"
import Home from "./features/"
import Menu from "./features/menu/Menu.tsx"

const router = createBrowserRouter([
  {path: "/", element: <Home/> },
  {path: "/menu", element: <Menu/>},
])
function App() {


  return (
    <router.Provider router={router} />
  )
}

export default App
