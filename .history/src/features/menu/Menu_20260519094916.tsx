import { get } from "node:http";
import { getMenu } from "../../services/apiRestaurant";

function Menu() {
  return <h1>Menu</h1>;
}
function loader() {
  const menu = await getMenu();
  return menu;
}
export default Menu;
