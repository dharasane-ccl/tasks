import React, { useState, useCallback, useEffect } from "react";
import { debounce } from "lodash";
import "./App.css";
type SearchProps = {
  onSearch: (id: number | null) => void;
};
export default function Search({ onSearch }: SearchProps) {
  const [query, setQuery] = useState("");
  const debouncedSearch = useCallback(
    debounce((value: string) => {
      const id = parseInt(value, 10);
      if (!isNaN(id)) {
        onSearch(id);
      }
    }, 500),
    [onSearch]
  );
  useEffect(() => {
    return () => {
      debouncedSearch.cancel();
    };
  }, [debouncedSearch]);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    debouncedSearch(value);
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
