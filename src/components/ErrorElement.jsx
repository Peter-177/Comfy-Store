import { useRouteError } from "react-router-dom";

const ErrorElement = () => {
  const error = useRouteError();
  if (error.status === 404) {
    return <div>there was an error...</div>;
  }
};

export default ErrorElement;
