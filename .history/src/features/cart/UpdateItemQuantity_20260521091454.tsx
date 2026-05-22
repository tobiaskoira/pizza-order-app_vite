import { useDispatch } from "react-redux";
import Button from "../../ui/Button";
import {curre}


export default function UpdateItemQuantity({ pizzaId, currentQuantity }) {
    const dispatch = useDispatch();
  return (
    <div className="flex items-center gap-2 md:gap-3">
      <Button type="small" onClick={() => dispatch({ type: 'cart/decreaseItemQuantity', payload: pizzaId })}>-</Button>
      <span className="text-sm font-medium">{currentQuantity}</span>
      <Button type="small" onClick={() => dispatch({ type: 'cart/increaseItemQuantity', payload: pizzaId })}>+</Button> 
    </div>
  );
}