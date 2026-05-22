import { useSelector } from "react-redux";

function Username() {
  const username = useSelector((state) => state.user.username);
  return (
    <div className="hidden md:block">
      <h1 className="text-xl font-bold text-yellow-700">
        Welcome back, {Username}!
      </h1>
    </div>
  );
}

export default Username;