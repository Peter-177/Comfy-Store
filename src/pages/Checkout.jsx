import { redirect } from "react-router-dom";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import { SectionTitle, CartTotals, CheckoutForm } from "../components";

export const loader = (Store) => async () => {
  const user = Store.getState().userState.user;
  if (!user) {
    toast.warn("You must be logged in to checkout");
    return redirect("/login");
  }
  return null;
};

const Checkout = () => {
  const cartItems = useSelector((state) => state.cartState.cartTotal);
  if (cartItems === 0) {
    return <SectionTitle text={"Your cart is empty"} />;
  }
  return (
    <>
      <SectionTitle text={"place your order"} />
      <div className="mt-8 grid gap-8 md:grid-cols-2 items-start">
        <CheckoutForm />
        <CartTotals />
      </div>
    </>
  );
};

export default Checkout;
