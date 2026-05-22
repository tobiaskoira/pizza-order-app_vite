import { formatCurrency } from '../../utilities/helpers';
import Button from "../../ui/Button";
import { DeleteItem } from "./DeleteItem";
import { UpdateItemQuantity } from "./UpdateItemQuantity";

interface Item {
  pizzaId: number;
  name: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

function CartItem({ item }: { item: Item }) {
  const { pizzaId, name, quantity, totalPrice } = item;

  return (
<li className="py-3 sm:flex sm:items-center sm:justify-between">
      <p className="mb-1 sm:mb-0">
        {quantity}&times; {name}
      </p>
      <div className="flex items-center justify-between sm:gap-6">
        <p className="text-sm font-bold">{formatCurrency(totalPrice)}</p>

         <UpdateItemQuantity
          pizzaId={pizzaId}
          currentQuantity={quantity}
        /> 
        <DeleteItem pizzaId={item.pizzaId} />
      </div>
    </li>
  );
}

export default CartItem;
