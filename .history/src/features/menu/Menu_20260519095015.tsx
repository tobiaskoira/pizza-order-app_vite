import { get } from "node:http";
import { getMenu } from "../../services/apiRestaurant";

function Menu() {
  return <h1>Menu</h1>;
}
export async functionloader() {
  const menu = await getMenu();
  return menu;
}
export default Menu;
