import { useDispatch } from "react-redux";
import Button from "../../ui/Button";

export function DeleteItem() 
{
const
    return (
        <Button type="small" onclick={() => dispatch({ type: 'cart/deleteItem', payload: item }) }>Delete</Button>
    );
}