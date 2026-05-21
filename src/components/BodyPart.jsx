import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
export default function BodyPart({ countries, search ,  region}) {

 const filteredCountries = countries.filter((country) => {

  const matchSearch = country.name
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchRegion = region
    ? country.region === region
    : true;

  return matchSearch && matchRegion;
});
    const navigate = useNavigate();

  return (
    <div className="grid gap-8 px-6 py-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
  
      

      {filteredCountries.map((country, index) => (
        <div
          key={index}
           onClick={() => navigate(`/country/${country.name}`)}
          className="rounded-md overflow-hidden shadow-md hover:scale-105 transition duration-300 cursor-pointer"
          style={{
            backgroundColor: "var(--Elements)",
            color: "var(--Text)",
          }}
        >

          {/* Flag */}
          <img
            src={country.flags?.png || country.flag}
            alt={country.name}
            className="w-full h-40 object-cover"
          />

          {/* Content */}
          <div className="p-4 space-y-2">

            <h2 className="font-bold text-lg">
              {country.name}
            </h2>

            <p className="text-sm">
              <span className="font-semibold">Population:</span>{" "}
              {country.population}
            </p>

            <p className="text-sm">
              <span className="font-semibold">Region:</span>{" "}
              {country.region}
            </p>

            <p className="text-sm">
              <span className="font-semibold">Capital:</span>{" "}
              {country.capital}
            </p>

          </div>
        </div>
      ))}

    </div>
  );
}