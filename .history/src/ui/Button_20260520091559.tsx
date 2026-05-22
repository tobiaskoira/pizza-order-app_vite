export default function Button({ children, ...rest }) {

    const styles = {
        small: "bg-yellow-400 uppercase font-semibold text-stone-800 px-3 py-2 rounded-full inline-block tracking-wide hover:bg-yellow-300 transition-colors duration-300",
        medium: "bg-yellow-400 uppercase font-semibold text-stone-800 px-4 py-3 rounded-full inline-block tracking-wide hover:bg-yellow-300 transition-colors duration-300",
        large: "bg-yellow-400 uppercase font-semibold text-stone-800 px-5 py-4 rounded-full inline-block tracking-wide hover:bg-yellow-300 transition-colors duration-300",}

   
  return (
    <button
      {...rest}
      className="bg-yellow-400 uppercase font-semibold text-stone-800 px-4 py-3 rounded-full inline-block tracking-wide hover:bg-yellow-300 transition-colors duration-300"
    >
      {children}
    </button>
  );
}