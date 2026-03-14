import { Outlet, useNavigation } from "react-router-dom";
import { Header, Navbar, Loading } from "../components";

const HomeLayout = () => {
  const nav = useNavigation();
  const isPageLoading = nav.state === "loading";
  return (
    <>
      <Header />
      <Navbar />
      {isPageLoading ? (
        <Loading />
      ) : (
        <section className="mx-auto max-w-6xl px-8 py-2">
          <Outlet />
        </section>
      )}
    </>
  );
};

export default HomeLayout;
