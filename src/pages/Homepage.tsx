import React, { useState } from "react";
import Search from "../components/Search";
import Dropdown from "../components/Dropdown";
import CountryCard from "../components/CountryCard";
import countriesData from "../data.json";
import type { Country } from "../types/country";

const Homepage: React.FC = () => {
  const [allCountries] = useState<Country[]>(
    countriesData as unknown as Country[],
  );
  console.log(allCountries);

  // FILTERING LOGIC
  // searchText holds whatever the user has typed in the search input

  const [searchText, setSearchText] = useState<string>("");

  // selectedRegion holds the region chosen from the dropdown
  const [selectedRegion, setSelectedRegion] = useState<string>("");

  const filteredCountries = allCountries.filter((filtered) => {
    const filteredBySearch = filtered.name
      .toLowerCase()
      .includes(searchText.toLowerCase());

    // Check if the country matches the selected region (skip check if no region is selected)
    const filteredByRegion = selectedRegion
      ? filtered.region === selectedRegion
      : true;

    // only show countries that pass Both checks
    return filteredBySearch && filteredByRegion;
  });
  console.log(filteredCountries);

  return (
    <div className="min-h-screen bg-[fcfcfc] dark:bg-[#202C37] ">
      {/* Search and Dropdown bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 px-6 md:px-16 py-8 bg-[#fcfcfc] dark:bg-[#202C37] max-auto">
        {/* Drill selectedText and the setter function down to search.tsx */}
        <Search searchText={searchText} onSearch={setSearchText} />
        {/* Drill selectedRegion and setter function down to dropdown.jsx */}
        <Dropdown
          selectedRegion={selectedRegion}
          onRegionSelected={setSelectedRegion}
        />
      </div>
      {/* Display either allcountries, filteredbysearch or filteredbyregion based on condition */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 px-6 py-8 gap-10 md:px-16 max-w-360 mx-auto">
        {filteredCountries.length > 0 ? (
          filteredCountries.map((eachCountry) => {
            return <CountryCard eachCountry={eachCountry} />;
          })
        ) : (
          <p className="col-span-4 text-center text-[#111517] text-sm mt-10">
            No Countries found {searchText}
          </p>
        )}
        ;
      </div>
    </div>
  );
};

export default Homepage;
