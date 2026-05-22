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
        <li key={item.pizzaId} className="flex justify-between py-2">
                    <div>
                      <p className='font-medium'>{item.name}</p>
                      <p className='text-sm text-stone-500'>{item.quantity} x {formatCurrency(item.unitPrice)}</p>
                    <p className='font-medium'>{formatCurrency(item.totalPrice)}</p> 
                    </div>
              
                  </li>
        <p>{formatCurrency(totalPrice)}</p>
        <DeleteItem pizzaId={pizzaId}/>
      </div>
    </li>
  );
}

export default CartItem;
