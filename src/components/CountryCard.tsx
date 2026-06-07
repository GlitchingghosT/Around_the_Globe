// import React from "react";
import { Link } from "react-router-dom";
import type { Country } from "../types/country";

interface CountryStructure {
  eachCountry: Country;
}

const CountryCard = ({ eachCountry }: CountryStructure) => {
  return (
    <Link
      to={`/country/${eachCountry.name}`}
      className="no-underline rounded-lg shadow-md overflow-hidden bg-[#ffffff] text-[#111517] hover:scale-105 dark:bg-[#2B3945] dark:text-[#ffffff] transition-transform duration-300 block w-72"
    >
      <img
        src={eachCountry.flags.png}
        alt=""
        className="w-72 h-38 object-cover"
      />
      <div className="px-6 pt-6 pb-10 text-start ">
        <h3 className="font-semibold text-base mb-3">{eachCountry.name} </h3>
        <div className="">
          <p className="py-1 text-sm font-light">
            <span className="font-semibold">Population: </span>{" "}
            {eachCountry.population.toLocaleString()}
          </p>
          <p className="py-1 text-sm font-light">
            <span className="font-semibold">Region: </span>
            {eachCountry.region}
          </p>
          <p className="py-1 text-sm font-light">
            <span className="font-semibold">Capital: </span>{" "}
            {eachCountry.capital}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default CountryCard;
