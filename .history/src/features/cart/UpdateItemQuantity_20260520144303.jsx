import { useDispatch } from "react-redux";
import Button from "../../ui/Button";
export default function UpdateItemQuantity({ pizzaId, currentQuantity }) {
    const dispatch = useDispatch();
  return (
    <div>
       <Button type="small" onClick={() => dispatch({ type: 'cart/increaseItemQuantity', payload: { pizzaId, quantity: currentQuantity - 1 } })}>-</Button>
      <span>{currentQuantity}</span>
      <Button type="small" onClick={() => dispatch({ type: 'cart/decreaseItemQuantity', payload: { pizzaId, quantity: currentQuantity + 1 } })}>+</Button> 
    </div>
  );
}