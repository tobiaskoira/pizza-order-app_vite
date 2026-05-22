import { useDispatch } from "react-redux";
import Button from "../../ui/Button";

export function DeleteItem({item.pizzaId}) 
{
    const dispatch = useDispatch();
    return (
        <Button type="small" onclick={() => dispatch({ type: 'cart/deleteItem', payload: {item.pizzaId} }) }>Delete</Button>
    );
}