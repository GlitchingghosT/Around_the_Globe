import React from "react";
import { IoMdSearch } from "react-icons/io";

interface SearchProps {
  searchText: string;
  onSearch: (value: string) => void;
}

const Search: React.FC<SearchProps> = ({ searchText, onSearch }) => {
  return (
    <div className="relative w-full md:w-96">
      <label htmlFor="country-search" className="sr-only">
        Search for a country
      </label>
      <IoMdSearch
        aria-hidden="true"
        className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-600 dark:text-gray-300"
      />
      <input
        id="country-search"
        type="search"
        value={searchText}
        onChange={(event) => {
          onSearch(event.currentTarget.value);
        }}
        placeholder="Search for a country..."
        className="w-full pl-14 py-3 rounded-md border-none shadow-md outline-none bg-white text-gray-700 placeholder:text-gray-500 text-sm dark:bg-[#2B3945] dark:text-white dark:placeholder:text-gray-300"
      />
    </div>
  );
};

export default Search;
