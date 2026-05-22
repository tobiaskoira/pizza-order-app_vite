export default function Button({ children, ...rest }) {

    const styles = {
        small: "bg-yellow-400 uppercase font-semibold text-stone-800 px-3 py-2 rounded-full inline-block tracking-wide hover:bg-yellow-300 transition-colors duration-300",
        medium: "bg-yellow-400 uppercase font-semibold text-stone-800 px-4 py-3 rounded-full inline-block tracking-wide hover:bg-yellow-300 transition-colors duration-300",
        large: "bg-yellow-400 uppercase font-semibold text-stone-800 px-5 py-4 rounded-full inline-block tracking-wide hover:bg-yellow-300 transition-colors duration-300",
        secondary: "bg-transparent uppercase font-semibold text-yellow-400 border-2 border-yellow-400 px-3 py-2.5 rounded-full inline-block tracking-wide hover:bg-yellow-400 hover:text-stone-800 transition-colors duration-300"
    }

   
  return (
    <button
      {...rest}
      className={styles[rest.type || "medium"]}
    >
      {children}
    </button>
  );
}