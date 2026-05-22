import { useSelector } from "react-redux";
import CreateUser from "../features/user/CreateUser";
function Home() {
  const username = useSelector((state) => state.user.username);
  return (
    <div className="text-center my-4">
      <h1 className="text-4xl font-bold  mb-4 text-yellow-700">
        The best pizza.
        <br />
        <span className="text-xl text-yellow-500">
        Straight out of the oven, straight to you.</span>
      </h1>
      {!username &&
      <CreateUser/>}
    </div>
  );
}

export default Home;
