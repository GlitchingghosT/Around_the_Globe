import React from "react";
import { RiArrowDropDownLine } from "react-icons/ri";
import { useState } from "react";

const regions = [
  "Europe",
  "Africa",
  "Oceania",
  "Americas",
  "Polar",
  "Asia",
  "Antarctic Ocean",
  "Antarctic",
];

interface DropdownProps {
  selectedRegion: string;
  onRegionSelected: (region: string) => void;
}

const Dropdown: React.FC<DropdownProps> = ({
  selectedRegion,
  onRegionSelected,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const handleSelect = (region: string) => {
    if (region === selectedRegion) {
      onRegionSelected("");
    } else {
      onRegionSelected(region);
    }
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between px-5 py-3 rounded-md shadow-md bg-[#ffffff] text-[#111517] text-sm font-semibold border-none cursor-pointer w-52 dark:bg-[#2B3945] dark:text-[#ffffff]"
      >
        <p>{selectedRegion ? selectedRegion : "Filter by Region"} </p>
        <RiArrowDropDownLine
          className={`text-lg transition-transform duration-500 ${isOpen ? "rotate-180" : "rotate-0"}`}
        />
      </button>

      {/* The dropdown list should only show when isOpen is true */}
      {/* {isOpen && ()} */}
      <ul
        className={`absolute top-full transition-all origin-top duration-500 mt-2 w-52 rounded-md shadow-md py-3 z-10 list-none p-0 bg-[#ffffff] dark:text-[#ffffff] dark:bg-[#2B3945] text-[#111517] text-start ${isOpen ? "max-h-49 opacity-100 scale-100 overflow-y-scroll" : "max-h-0 opacity-0 scale-95 pointer-events-none "}`}
      >
        {regions.map((region) => {
          return (
            <li
              onClick={() => {
                return handleSelect(region);
              }}
              className="px-5 py-2 cursor-pointer dark:hover:bg-[#202C37] text-sm hover:bg-gray-100 transition-colors duration-300"
            >
              {region}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Dropdown;
