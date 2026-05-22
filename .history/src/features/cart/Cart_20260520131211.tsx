import { Link } from 'react-router-dom';
import Button from '../../ui/Button';
import LinkButton from '../../ui/LinkButton';
import { formatCurrency } from '../../utilities/helpers';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import EmptyCart from './EmptyCart';

const fakeCart = [
  {
    pizzaId: 12,
    name: 'Mediterranean',
    quantity: 2,
    unitPrice: 16,
    totalPrice: 32,
  },
  {
    pizzaId: 6,
    name: 'Vegetale',
    quantity: 1,
    unitPrice: 13,
    totalPrice: 13,
  },
  {
    pizzaId: 11,
    name: 'Spinach and Mushroom',
    quantity: 1,
    unitPrice: 15,
    totalPrice: 15,
  },
];

function Cart() {
  
  const cart = useSelector((state) => state.cart.cart);
  const username = useSelector((state) => state.user.username);
  const dispatch = useDispatch();
  if (cart.length === 0) return <EmptyCart />;
  return (
    <div className='px-4 py-3'>
      <LinkButton to="/menu">&larr; Back to menu</LinkButton>

      <h2 className='mt-7 text-xl font-semibold'>Your cart, {username}</h2>
      <ul className='divide-y divide-stone-200 border-b mt-3 mb-6'>
        {cart.map(item => (
          <li key={item.pizzaId} className="flex justify-between py-2">
            <div>
              <p className='font-medium'>{item.name}</p>
              <p className='text-sm text-stone-500'>{item.quantity} x {formatCurrency(item.unitPrice)}</p>
            <p className='font-medium'>{formatCurrency(item.totalPrice)}</p> 
            </div>
           
            <Button type="small" onclick={() => dispatch({ type: 'cart/deleteItem', payload: item }) }>Delete</Button>
          </li>
        ))}
      </ul>

      <div className='space-x-4'>
        <Button to="/order/new">Order pizzas</Button>
        <Button type="secondary" onClick={() => dispatch({ type: 'cart/clearCart' })}>Clear card</Button>

      </div>
    </div>
  );
}

export default Cart;
