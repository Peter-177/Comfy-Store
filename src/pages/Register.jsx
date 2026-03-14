import { toast } from "react-toastify";
import { FormInput, SubmitBtn } from "../components";
import { Link, Form, redirect } from "react-router-dom";
import { customFetch } from "../Utils";

export const action = async ({ request }) => {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);

  try {
    await customFetch.post("/auth/local/register", data);
    toast.success("Account created successfully");
    return redirect("/login");
  } catch (error) {
    const errorMsg =
      error?.response?.data?.error?.message ||
      "please double check your credentials";
    toast.error(errorMsg);
    return null;
  }
};

const Register = () => {
  return (
    <section className="h-screen grid place-items-center">
      <Form method="post" className="w-96 p-8 shadow-lg flex flex-col gap-y-4">
        <h4 className="font-bold text-center text-3xl">Register</h4>
        <FormInput type={"username"} label={"username"} name={"username"} />
        <FormInput type={"email"} label={"email"} name={"email"} />
        <FormInput type={"password"} label={"password"} name={"password"} />
        <div>
          <SubmitBtn text={"Register"} />
        </div>
        <p className="flex gap-3">
          Already have an account ?{" "}
          <Link
            to={"/Login"}
            className="ml-2 link-hover text-pink-400 link-primary capitalize"
          >
            Login
          </Link>
        </p>
      </Form>
    </section>
  );
};

export default Register;
