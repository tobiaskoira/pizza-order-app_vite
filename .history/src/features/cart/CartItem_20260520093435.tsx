import { formatCurrency } from "../../utils/formatCurrency";
import Button from "../../ui/Button";
function CartItem({ item }) {
  const { pizzaId, name, quantity, totalPrice } = item;

  return (
    <li>
      <p>
        {quantity}&times; {name}
      </p>
      <div>
        <p>{formatCurrency(totalPrice)}</p>
   <     <Button type="small">Delete</Button>>
      </div>
    </li>
  );
}

export default CartItem;
