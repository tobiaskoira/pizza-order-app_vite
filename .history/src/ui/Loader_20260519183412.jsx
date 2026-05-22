function Loader() {
  return (
    <div className="absolute bg-slate-200/20 inset-0 backdrop-blur-sm flex items-center justify-center  z-10 pointer-events-none">
      <div className="loader">
        <span>Loading...</span>
      </div>
    </div>
  );
}

export default Loader;