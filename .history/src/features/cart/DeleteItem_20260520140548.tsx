import { useDispatch } from "react-redux";
import Button from "../../ui/Button";

export function DeleteItem({itepizzaId}) 
{
    const dispatch = useDispatch();
    return (
        <Button type="small" onclick={() => dispatch({ type: 'cart/deleteItem', payload: {pizzaId} }) }>Delete</Button>
    );
}