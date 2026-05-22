import Button from "../../ui/Button";
import { formatCurrency } from "../../utilities/helpers";
import { useDispatch, useSelector } from "react-redux";
function MenuItem({ pizza }) {
import { useDispatch } from "react-redux";

interface Pizza {
  id: number;
  name: string;
  unitPrice: number;
  ingredients: string[];
  soldOut: boolean;
  imageUrl: string;
}

function MenuItem({ pizza }: { pizza: Pizza }) {

  const dispatch = useDispatch();
  const { id, name, unitPrice, ingredients, soldOut, imageUrl } = pizza;


  const handleAddToCart = () => {
    // dispatch an action to add the pizza to the cart
  
  const newItem = {
        
        pizzaId: id,
        name: name,
        quantity: 1,
        unitPrice,
        totalPrice: unitPrice*1,
    
  };
 dispatch({ type: "cart/addItem", payload: newItem });
}
  return (
    <li className="flex gap-4 py-2">
      <img src={imageUrl} alt={name} className={`h-24 ${soldOut ? 'grayscale opacity-70' : ''}`}/>
      <div className="flex flex-col  w-full">
        <p className="font-medium">{name}</p>
        <p className="text-sm italic text-stone-500 capitalize">{ingredients.join(', ')}</p>
        <div className="mt-auto flex items-center justify-between">
          {!soldOut ? <p className="text-sm">{formatCurrency(unitPrice)}</p> : <p className="text-sm uppercase font-medium text-stone-200">Sold out</p>}
        {!soldOut && <Button type="small" onClick={handleAddToCart}>Add to cart</Button>}
        </div>
      </div>
    </li>
  );
}

export default MenuItem;
