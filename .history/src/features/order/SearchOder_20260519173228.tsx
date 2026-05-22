import {useState} from "react";
import { useNavigate } from "react-router-dom";

export default function SearchOrder() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  function handleSubmit(e: React.FormEvent) {
      e.preventDefault();
      console.log(query);
      if (!query) return;
      navigate(`/order/${query}`);
      setQuery("");
    }
  return (
    <form onSubmit={handleSubmit}>
    <input
      type="text"
      placeholder="Search orders..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      className="rounded-full bg-yellow-50 border-2 border-yellow-400 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-colors duration-300"
    />
    </form>
  );
}

