import { useDispatch } from "react-redux";
export default function UpdateItemQuantity({ pizzaId, currentQuantity }) {
  return (
    <div>
       <Button type="small" onClick={() => dispatch({ type: 'cart/updateItemQuantity', payload: { pizzaId, quantity: currentQuantity - 1 } })}>-</Button>
      <span>{currentQuantity}</span>
      <Button type="small" onClick={() => dispatch({ type: 'cart/updateItemQuantity', payload: { pizzaId, quantity: currentQuantity + 1 } })}>+</Button> 
    </div>
  );
}