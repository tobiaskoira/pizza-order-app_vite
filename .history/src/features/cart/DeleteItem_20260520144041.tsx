import { useDispatch } from "react-redux";
import Button from "../../ui/Button";

export function DeleteItem({pizzaId}) 
{
    const dispatch = useDispatch();
    return (
        <Button type="small" onclick={() => dispatch({ type: 'cart/deleteItem', payload: pizzaId }) }>Delete</Button>
        <Button type="small" onClick={() => dispatch({ type: 'cart/deleteItem', payload: pizzaId }) }>Delete</Button>
    );
}