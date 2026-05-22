import { useSelector } from "react-redux";

function Username() {
  const username = useSelector((state) => state.user.username);
  if (!username) return null;
  return (
    <div className="hidden md:block">
      <h1 className="text-xl font-bold text-yellow-700">
        Welcome back, {username}!
      </h1>
    </div>
  );
}

export default Username;