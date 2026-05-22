import { useLoaderData } from "react-router-dom";
import { getMenu } from "../../services/apiRestaurant";

function Menu() {
  const menu = useLoaderData();
  console.log(menu); // this is where the menu data will be available once we have it
  return (<ul>
    {menu.map(pizza => (
      <Menu>
    ))} 
  </ul>);
}
export async function loader() {
  const menu = await getMenu();
  return menu;
}
export default Menu;
