import { formatCurrency } from "../../utils/formatCurrency";
import Button from "../../ui/Button";
import { DeleteItem } from "./DeleteItem";
function CartItem({ item }) {
  const { pizzaId, name, quantity, totalPrice } = item;

  return (
    <li>
      <p>
        {quantity}&times; {name}
      </p>
      <div>
        <p>{formatCurrency(totalPrice)}</p>
             <DeleteItem pizzaId={item.pizzaId}/>
      </div>
    </li>
  );
}

export default CartItem;
