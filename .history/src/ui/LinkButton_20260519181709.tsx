import { Link } from "react-router-dom";
export default function LinkButton({ children, ...rest }) {
  return (

        <Link to="to" {...rest} className=">{children}</Link>
  );
}