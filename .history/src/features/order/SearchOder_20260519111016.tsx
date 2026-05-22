import {useState} from "react";

export default function SearchOrder() {
  const [query, setQuery] = useState("");

  return (
    <form onSubmit={handleSubmit}></form>
    <input
      type="text"
      placeholder="Search orders..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />
  );
}

