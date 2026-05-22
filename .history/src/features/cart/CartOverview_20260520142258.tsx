import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
function CartOverview() {
  const cart = useSelector((state) => state.cart.cart);
  if (cart.length === 0) return null;
  return (
    <div className="bg-yellow-800 text-stone-200 uppercase p-1 mb-4 first-letter:md:p-4 md:mb-8 flex items-center justify-between rounded-md">
      <p className="text-stone-300 font-semibold space-x-4">
        <span>{cart.length} pizzas</span>
        <span>${cart.reduce((acc, item) => acc + item.totalPrice, 0).toFixed(2) }</span>
      </p>
     <Link to="/cart">Open cart &rarr;</Link> 
    </div>
  );
}

export default CartOverview;
