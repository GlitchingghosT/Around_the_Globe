import type { ChangeEvent } from "react";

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

const Dropdown = ({ selectedRegion, onRegionSelected }: DropdownProps) => {
  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onRegionSelected(event.target.value);
  };

  return (
    <div className="relative">
      <label htmlFor="region-filter" className="sr-only">
        Filter by region
      </label>
      <select
        id="region-filter"
        value={selectedRegion}
        onChange={handleChange}
        className="w-52 cursor-pointer rounded-md border-none bg-[#ffffff] px-5 py-3 text-sm font-semibold text-[#111517] shadow-md outline-none focus-visible:ring-2 focus-visible:ring-[#2B3945] dark:bg-[#2B3945] dark:text-[#ffffff] dark:focus-visible:ring-[#ffffff]"
      >
        <option value="">All regions</option>
        {regions.map((region) => (
          <option key={region} value={region}>
            {region}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Dropdown;
