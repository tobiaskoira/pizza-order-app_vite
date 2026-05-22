import { createBrowserRouter } from "react-router-dom"
import Home from "./ui/Home.tsx"

createBrowserRouter([
  { path: "/", element: <Home/> },
  {path: "/menu", element: <h1>Menu</h1>},
])
function App() {


  return (
    <>
      <h1>Fast React Pizza</h1>
    </>
  )
}

export default App
