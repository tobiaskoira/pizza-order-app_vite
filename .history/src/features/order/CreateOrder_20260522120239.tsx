import { create } from "node:domain";
import { Form, redirect, useNavigation } from "react-router-dom";
import { createOrder } from "../../services/apiRestaurant";
import Button from "../../ui/Button";
import { useDispatch, useSelector } from "react-redux";
import store from "../../store";
import { clearCart, getCart } from "../cart/CartSlice";
import { fetchAddress } from "../user/userSlice";

// https://uibakery.io/regex-library/phone-number
const isValidPhone = (str) =>
  /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(
    str
  );


function CreateOrder() {
  // const [withPriority, setWithPriority] = useState(false);
  const {username, status: addressStatus, position, address} = useSelector((state) => state.user);
  const cart = useSelector(getCart);
  const navigation = useNavigation();
  const isSubmitting = navigation.state === 'submitting';
  const dispatch = useDispatch();
  const isLoadingAddress = addressStatus === "loading";
  return (
    <div className="px-4 py-6">
      <h2 className="text-xl font-semibold mb-6">Ready to order? Let's go!</h2>

      <Form method="POST">
        <div className="  mb-5 flex gap-2 flex-col sm:flex-row sm:items-center">
          <label className="sm:basis-40">First Name</label>
          <input className="input" type="text" name="customer"  defaultValue={username} required />
        </div>

        <div className="mb-5 flex gap-2 flex-col sm:flex-row sm:items-center">
          <label className="sm:basis-40">Phone number</label>
       
            <input className="input" type="tel" name="phone" required />
        
        </div>

        <div className="mb-5 flex gap-2 flex-col sm:flex-row sm:items-center">
             
          <label className="sm:basis-40">Address</label>
     
            <input className="input" type="text" name="address" defaultValue={address} disabled={isLoadingAddress} value={address}required />
    <span><Button 
    type="small" 
    onClick={(e) => {
      e.preventDefault(); 
      dispatch(fetchAddress())}}>Get my address</Button></span>
        </div>

        <div className="mb-12 flex gap-2 items-center">
          <input
          className="h-6 w-6 accent-yellow-400 focus:ring "
            type="checkbox"
            name="priority"
            id="priority"
            // value={withPriority}
            // onChange={(e) => setWithPriority(e.target.checked)}
          />
          <label htmlFor="priority">Want to yo give your order priority?</label>
        </div>

        <div>
          <input type="hidden" name="cart" value={JSON.stringify(cart)} />
        </div>
        
        <div>
          <Button type="medium" disabled={isSubmitting}>
         
            {isSubmitting ? "Placing order..." : "Order now"}
        </Button>
        </div>
      </Form>
    </div>
  );
}

export async function action({ request }) {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);
  console.log(data);
  if (!isValidPhone(data.phone)) {
    throw new Error("Please enter a valid phone number");
  }
  const order = {
    ...data,
    cart: JSON.parse(data.cart),
    priority: data.priority === "on",
    status: "pending",
  };
  console.log(order);
  const newOrder = await createOrder(order);
  console.log(newOrder);
  // Here we would send the data to the server, but for this demo we'll just log it
  store.dispatch(clearCart()); // Clear the cart after creating the order
  return redirect(`/order/${newOrder.id}`); // Redirect to the order page after creating the order
}
export default CreateOrder;
