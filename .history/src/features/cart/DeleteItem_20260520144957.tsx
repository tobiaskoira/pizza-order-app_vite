import { useDispatch } from "react-redux";
import Button from "../../ui/Button";

export function DeleteItem({pizzaId}) 
export function DeleteItem({ pizzaId }: { pizzaId: number }) 
{
    const dispatch = useDispatch();
    return (
        <Button type="small" onClick={() => dispatch({ type: 'cart/deleteItem', payload: pizzaId }) }>Delete</Button>
    );
}