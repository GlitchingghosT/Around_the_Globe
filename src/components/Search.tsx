import React from "react";
import { IoMdSearch } from "react-icons/io";

interface SearchProps {
  searchText: string;
  onSearch: (value: string) => void;
  // a function to call whenever the user types
}

const Search: React.FC<SearchProps> = ({ searchText, onSearch }) => {
  return (
    <div className="relative w-full md:w-96">
      <IoMdSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />
      <input
        type="text"
        value={searchText}
        onInput={(event) => {
          onSearch(event.currentTarget.value);
        }}
        placeholder="Search for a country..."
        className="w-full pl-14 py-3 rounded-md border-none shadow-md outline-none bg-[#ffffff] text-[#808080] placeholder:text-gray-400 text-sm dark:bg-[#2B3945] dark:text-[#ffffff] dark:placeholder:text-gray-300"
      />
    </div>
  );
};

export default Search;
