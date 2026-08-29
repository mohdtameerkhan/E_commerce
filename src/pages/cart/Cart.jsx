import { useSelector } from "react-redux";
import { EmptyCart } from "../../component/cart/EmptyCart";
import { CartItem } from "../../component/cart/CartItem";


export const Cart = () => {
  const cartItems = useSelector((state) => state.cart.items);

  return (
    
     <>
      {
      cartItems.length === 0 ? 
      <EmptyCart /> : <CartItem cartItems={cartItems}/> 
      }
     </>          
  );
};