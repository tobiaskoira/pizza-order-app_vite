export default function Button({ children, ...rest }) {

    const type = rest.type === 'small' ? 'px-3 py-2 text-sm' : 'px-4 py-3';
    const type
  return (
    <button
      {...rest}
      className="bg-yellow-400 uppercase font-semibold text-stone-800 px-4 py-3 rounded-full inline-block tracking-wide hover:bg-yellow-300 transition-colors duration-300"
    >
      {children}
    </button>
  );
}