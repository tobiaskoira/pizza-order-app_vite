import { useLoaderData } from "react-router-dom";
import { getMenu } from "../../services/apiRestaurant";
import MenuItem from "./MenuItem.tsx";

function Menu() {
  const menu = useLoaderData() as any[];
  console.log(menu); // this is where the menu data will be available once we have it
  return (<ul>
    {menu.map(pizza => (
      <MenuItem key={pizza.id} pizza={pizza} />
    ))} 
  </ul>);
}
export async function loader() {
  const menu = await getMenu();
  return menu;
}
export default Menu;
