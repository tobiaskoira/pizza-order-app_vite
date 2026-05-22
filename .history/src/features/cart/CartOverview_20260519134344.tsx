import { Link } from "react-router-dom";

function CartOverview() {
  return (
    <div className="bg-yellow-800 text-stone-200 uppercase p-4 mb-8 ">
      <p className="text-stone-300 font-semibold sp">
        <span>23 pizzas</span>
        <span>$23.45</span>
      </p>
     <Link to="/cart">Open cart &rarr;</Link> 
    </div>
  );
}

export default CartOverview;
