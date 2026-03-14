import { FeaturedProducts } from "../components";
import Hero from "../components/Hero";
import { customFetch } from "../Utils";

const url = "./Products?featured=true";

export const loader = async () => {
  const response = await customFetch(url);
  const products = response.data.data;
  return { products };
};

const Landing = () => {
  return (
    <>
      <Hero />
      <FeaturedProducts/>
    </>
  );
};

export default Landing;
