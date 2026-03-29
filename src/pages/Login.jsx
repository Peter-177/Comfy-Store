import { FormInput, SubmitBtn } from "../components";
import { Form, Link, redirect, useNavigate } from "react-router-dom";
import { customFetch } from "../Utils";
import { toast } from "react-toastify";
import { Store } from "../Store";
import { loginUser } from "../feature/User/userSlice";
import { useDispatch } from "react-redux";
// eslint-disable-next-line react-refresh/only-export-components
export const action =
  (Store) =>
  async ({ request }) => {
    console.log(Store);

    const formData = await request.formData();
    const data = Object.fromEntries(formData);

    try {
      const response = await customFetch.post("/auth/local", data);
      Store.dispatch(loginUser(response.data));
      toast.success("Logged in successfully");
      return redirect("/");
    } catch (error) {
      const errorMsg = error?.response?.data?.error?.message;
      toast.error(errorMsg);
      return null;
    }
  };

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const loginAsGuestUser = async () => {
    try {
      const response = await customFetch.post("/auth/local", {
        identifier: "Peter@gmail.com",
        password: "12345678",
      });
      dispatch(loginUser(response.data));
      toast.success("Welcome guest user");
      navigate("/");
    } catch (error) {
      console.log(error.response?.data || error);
      toast.error("guest user login error.");
    }
  };

  return (
    <section className="h-screen grid place-items-center">
      <Form
        method="post"
        className="card w-96 p-8 bg-base-100 shadow-lg flex flex-col gap-y-4"
      >
        <h4 className="text-center text-3xl font-bold">Login</h4>
        <FormInput type={"email"} name={"identifier"} label={"email"} />
        <FormInput type={"password"} name={"password"} label={"password"} />
        <div className="mt-4">
          <SubmitBtn text={"Login"} />
        </div>
        <button
          type="button"
          className="btn btn-secondary btn-block text-xl"
          onClick={loginAsGuestUser}
        >
          Continue as Guest
        </button>
        <p>
          Not a member yet?{" "}
          <Link
            to={"/register"}
            className="ml-2 link-hover text-pink-400 link-primary capitalize"
          >
            Register
          </Link>
        </p>
      </Form>
    </section>
  );
};

export default Login;
