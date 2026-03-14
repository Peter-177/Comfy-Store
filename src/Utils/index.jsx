import axios from "axios";

const Url = "https://strapi-store-server.onrender.com/api";

export const customFetch = axios.create({
  baseURL: Url,
});

export const formatPrice = (price) => {
  const dollarAmount = new Intl.NumberFormat("en-Us", {
    style: "currency",
    currency: "USD",
  }).format((price / 100).toFixed(2));
  return dollarAmount;
};

export const generateAmountOption = (number) => {
  return Array.from({ length: number }, (_, index) => {
    const amount = index + 1;
    return (
      <option key={amount} value={amount}>
        {amount}
      </option>
    );
  });
};
