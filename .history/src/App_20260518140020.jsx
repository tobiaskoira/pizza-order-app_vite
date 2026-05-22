import { createBrowserRouter } from "react-router-dom"
import Home from "./ui/Home.tsx"
import Menu from "./features/menu/Menu.tsx"

const router = createBrowserRouter([
  { path: "/", element: <Home/> },
  {path: "/menu", element: <Menu/>},
])
function App() {


  return (
<>
  )
}

export default App
