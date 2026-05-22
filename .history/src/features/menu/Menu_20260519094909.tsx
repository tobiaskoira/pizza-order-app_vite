import { get } from "node:http";

function Menu() {
  return <h1>Menu</h1>;
}
function loader() {
  const menu = await getMenu;
}
export default Menu;
