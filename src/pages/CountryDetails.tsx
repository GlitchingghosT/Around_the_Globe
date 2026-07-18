import React from "react";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useNavigate, useParams } from "react-router-dom";
import countriesData from "../data.json";
import type { Country } from "../types/country";
import { Link } from "react-router-dom";

const allCountries = countriesData as unknown as Country[];

const CountryDetails: React.FC = () => {
  const navigate = useNavigate();

  // useParams reads the ":name" value from the URL (e.g. /country/Nigeria -> name = "Nigeria")
  const { name } = useParams<{ name: string }>();

  // Find the matching country from the full API
  const country = allCountries.find((yourCountry) => {
    return yourCountry.name === name;
  });

  const getBorderName = (code: string): string => {
    const found = allCountries.find((border) => {
      return border.alpha3Code === code;
    });
    return found ? found.name : code;
  };

  if (!country) {
    return (
      <main className="min-h-screen bg-[#fcfcfc] px-6 py-20 text-center text-[#111517] dark:bg-[#202C37] dark:text-[#ffffff]">
        <h1 className="text-3xl font-extrabold">Country not found</h1>
        <p className="mt-4">We could not find a country named “{name}”.</p>
        <Link
          to="/"
          className="mt-8 inline-block rounded-md bg-[#ffffff] px-6 py-3 shadow-md dark:bg-[#2B3945]"
        >
          Return to all countries
        </Link>
      </main>
    );
  }

  return (
    <div className="bg-[#fcfcfc] dark:bg-[#202C37]  min-h-screen">
      <div className="max-w-360 mx-auto text-[#365869] p-6 md:p-16">
        <button
          onClick={() => {
            navigate(-1);
          }}
          className="flex items-center gap-2 px-6 py-2 mb-14 rounded-md shadow-md dark:bg-[#2B3945] dark:text-[#ffffff] bg-[#ffffff] text-[#111517] border-none cursor-pointer text-sm font-semibold hover:opacity-80 transition-opacity">
          <FaArrowLeftLong />
          <p>Back</p>
        </button>
        <div className="flex flex-col md:flex-row gap-16 md:gap-34 items-center">
          <img
            src={country.flags.png}
            alt={`Flag of ${country.name}`}
            className="w-full md:w-1/2 rounded-md shadow-md object-cover"
            style={{ aspectRatio: "16/9" }}
          />
          <div className="flex flex-col gap-6 md:w-1/2 text-start">
            <h1 className="text-2xl md:text-3xl font-extrabold dark:text-[#ffffff]">
              {country.name}
            </h1>

            <div className="flex flex-col sm:flex-row gap-8 sm:gap-16">
              <div className="space-y-2 text-sm">
                <p className="font-light dark:text-[#ffffff]">
                  <span className="font-semibold">Native Name: </span>
                  {country?.nativeName}
                </p>
                <p className="font-light dark:text-[#ffffff]">
                  <span className="font-semibold">Population: </span>{" "}
                  {country?.population.toLocaleString()}
                </p>
                <p className="font-light dark:text-[#ffffff]">
                  <span className="font-semibold">Region: </span>{" "}
                  {country?.region}
                </p>
                <p className="font-light dark:text-[#ffffff]">
                  <span className="font-semibold">Sub Region: </span>
                  {country?.subregion}
                </p>
                <p className="font-light dark:text-[#ffffff]">
                  <span className="font-semibold">Capital: </span>{" "}
                  {country?.capital}
                </p>
              </div>
              <div>
                <p className="font-light dark:text-[#ffffff]">
                  <span className="font-semibold">Top Level Domain: </span>{" "}
                  {country?.topLevelDomain}
                </p>
                <p className="font-light dark:text-[#ffffff]">
                  <span className="font-semibold">Currencies: </span>{" "}
                  {country.currencies
                    ?.map((currency) => {
                      return currency.name;
                    })
                    .join(", ")}
                </p>
                <p className="font-light dark:text-[#ffffff]">
                  <span className="font-semibold">Languages: </span>{" "}
                  {country.languages
                    ?.map((language) => {
                      return language.name;
                    })
                    .join(", ")}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 mt-4">
              <span className="font-semibold text-sm dark:text-[#ffffff]">
                Border Countries:{" "}
              </span>
              {country.borders?.map((eachBorder) => {
                return (
                  <Link
                    key={eachBorder}
                    to={`/country/${getBorderName(eachBorder)}`}
                    className="px-4 py-1 text-xs shadow-md rounded-sm bg-[#ffffff] text-[#111517] dark:text-[#ffffff] dark:bg-[#2B3945]">
                    {getBorderName(eachBorder)}
                  </Link>
                );
              }) || "N/A"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountryDetails;
