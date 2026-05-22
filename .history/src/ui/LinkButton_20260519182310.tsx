import { Link } from "react-router-dom";
export default function LinkButton({ children, ...rest }) {
  return (
    if (rest.to === "-1") return <button onClick={() => window.history.back()} {...rest} className="bg-yellow-400 uppercase font-semibold text-stone-800 px-4 py-3 rounded-full inline-block tracking-wide hover:bg-yellow-300 transition-colors duration-300">
        {children}
    </button>
    return <Link to="to" {...rest} className="bg-yellow-400 uppercase font-semibold text-stone-800 px-4 py-3 rounded-full inline-block tracking-wide hover:bg-yellow-300 transition-colors duration-300">

        <Link to="to" {...rest} 
        className="bg-yellow-400 uppercase font-semibold text-stone-800 px-4 py-3 rounded-full inline-block tracking-wide hover:bg-yellow-300 transition-colors duration-300">
            {children}
        </Link>
  );
}