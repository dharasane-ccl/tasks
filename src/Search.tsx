import React, { useState } from "react";
import "./App.css";
type SearchProps = {
  onSearch: (id: number) => void;
};

export default function Search({ onSearch }: SearchProps) {
  const [query, setQuery] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);

    
    const id = parseInt(value, 10);
    if (!isNaN(id)) {
      onSearch(id);
    }
  };

  return (
    <div className="search">
      <input
        type="number"
        placeholder="Search By Id..."
        value={query}
        onChange={handleChange}
      />
    </div>
  );
}
