import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./feature/cart/cartSlice";
import userReducer from "./feature/User/userSlice";

export const Store = configureStore({
  reducer: {
    cartState: cartReducer,
    userState: userReducer,
  },
});
