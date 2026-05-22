import { Link, useNa, useNavigate, useNavigatevigate } from "react-router-dom";
export default function LinkButton({ children, ...rest }){
  const navigate = useNavigate();
if (rest.to === "-1") {
    return (
        <button
        onClick={() => navigate(-1)}
     
        className="bg-yellow-400 uppercase font-semibold text-stone-800 px-4 py-3 rounded-full inline-block tracking-wide hover:bg-yellow-300 transition-colors duration-300">
            {children}
        </button>
    );
}
  return (
    

        <Link to="to" {...rest} 
        className="bg-yellow-400 uppercase font-semibold text-stone-800 px-4 py-3 rounded-full inline-block tracking-wide hover:bg-yellow-300 transition-colors duration-300">
            {children}
        </Link>
  );
}