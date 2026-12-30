import { useState } from "react";
import { Search } from "lucide-react";

interface SearchBarProps {
  onSearch: (keyword: string) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [keyword, setKeyword] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(keyword.trim());
  };

  return (
    <form
      onSubmit={handleSearch}
      className="flex w-full max-w-xl mx-auto h-[50px] overflow-hidden
        rounded-lg bg-white border border-gray-200
        shadow-sm transition-all duration-300
        focus-within:border-[#14C9C9]
        focus-within:shadow-md"
    >
      <input
        type="text"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="Enter your search term..."
        className="flex-1 min-w-0 px-5 text-sm text-gray-700
          bg-white outline-none placeholder:text-gray-400"
      />

      <button
        type="submit"
        className="w-16 shrink-0 flex items-center justify-center
          bg-[#14C9C9] text-white
          hover:bg-[#10B5B5]
          transition-colors duration-300"
        aria-label="Search"
      >
        <Search size={22} strokeWidth={2.2} />
      </button>
    </form>
  );
}
