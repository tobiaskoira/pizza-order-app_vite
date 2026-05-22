import { Link } from "react-router-dom";
export default function LinkButton({ children, ...rest }) {
  return (
    if (rest.to === "-1") {
      rest.onClick = () => window.history.back();
      delete rest.to;
    }

        <Link to="to" {...rest} 
        className="bg-yellow-400 uppercase font-semibold text-stone-800 px-4 py-3 rounded-full inline-block tracking-wide hover:bg-yellow-300 transition-colors duration-300">
            {children}
        </Link>
  );
}