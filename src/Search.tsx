import React, { useState, useCallback, useEffect } from "react";
import { debounce } from "lodash";
import "./App.css";

type SearchProps = {
  onSearch: (title: string | null) => void; 
};

export default function Search({ onSearch }: SearchProps) {
  const [query, setQuery] = useState("");

  const debouncedSearch = useCallback(
    debounce((value: string) => {
      if (value.trim() !== "") {
        onSearch(value); 
      } else {
        onSearch(null);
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
        type="text" 
        
        placeholder="Search By Title..."
        value={query}
        onChange={handleChange}
      />
    </div>
  );
}
