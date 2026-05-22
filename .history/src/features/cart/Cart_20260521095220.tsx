import { Link } from 'react-router-dom';
import Button from '../../ui/Button';
import LinkButton from '../../ui/LinkButton';
import { formatCurrency } from '../../utilities/helpers';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import EmptyCart from './EmptyCart';
import CartItem from './CartItem';
import { useNavigate } from 'react-router-dom';
import { getCart } from './CartSlice';

function Cart() {
  const navigate = useNavigate();
  const cart = useSelector(getCart());
  const username = useSelector((state) => state.user.username);
  const dispatch = useDispatch();
  if (cart.length === 0) return <EmptyCart />;
  return (
    <div className='px-4 py-3'>
      <LinkButton to="/menu">&larr; Back to menu</LinkButton>

      <h2 className='mt-7 text-xl font-semibold'>Your cart, {username}</h2>
      <ul className='divide-y divide-stone-200 border-b mt-3 mb-6'>

        {cart.map(item => (
          <CartItem key={item.pizzaId} item={item}/>
        ))}
      </ul>

      <div className='space-x-4'>
        <Button
  onClick={() => {
    if (cart.length > 0) navigate("/order/new");
  }}
>
  Order pizzas
</Button>
        <Button type="secondary" onClick={() => dispatch({ type: 'cart/clearCart' })}>Clear card</Button>

      </div>
    </div>
  );
}

export default Cart;
