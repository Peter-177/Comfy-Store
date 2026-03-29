import { ErrorElement } from "./components";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import {
  About,
  Checkout,
  Error,
  Register,
  Cart,
  HomeLayout,
  Landing,
  Login,
  Orders,
  Products,
  SingleProduct,
} from "./pages";

import { loader as landingLoader } from "./pages/Landing";
import { loader as singleProductLoader } from "./pages/SingleProduct";
import { loader as ProductLoader } from "./pages/Products";
import { action as registerAction } from "./pages/Register";
import { action as loginAction } from "./pages/Login";
import { loader as checkoutLoader } from "./pages/Checkout";
import { action as checkoutAction } from "./components/CheckoutForm";
import { loader as OrderLoader } from "./pages/Orders";
import { Store } from "./Store";

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <HomeLayout />,
      errorElement: <Error />,
      children: [
        {
          index: true,
          element: <Landing />,
          errorElement: <ErrorElement />,
          loader: landingLoader,
        },
        {
          path: "products",
          element: <Products />,
          errorElement: <ErrorElement />,
          loader: ProductLoader,
        },
        {
          path: "products/:id",
          element: <SingleProduct />,
          errorElement: <ErrorElement />,
          loader: singleProductLoader,
        },
        {
          path: "Checkout",
          element: <Checkout />,
          loader: checkoutLoader(Store),
          action: checkoutAction(Store),
        },
        {
          path: "Orders",
          element: <Orders />,
          loader: OrderLoader(Store),
        },
        {
          path: "Cart",
          element: <Cart />,
        },
        {
          path: "About",
          element: <About />,
        },
      ],
    },
    {
      path: "/login",
      element: <Login />,
      errorElement: <Error />,
      action: loginAction(Store),
    },
    {
      path: "/register",
      element: <Register />,
      errorElement: <Error />,
      action: registerAction,
    },
  ],
  {
    basename: "/Comfy-Store",
  }
);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
