import { useState } from "react";
export default function SearchPart({ search, setSearch ,region,
  setRegion}) {

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-7 my-5">

      {/* Search */}
      <div
        className="flex items-center gap-3 px-5 py-3 rounded-md shadow-md w-full max-w-md"
        style={{
          backgroundColor: "var(--Elements)",
          color: "var(--Text)",
        }}
        
      >
        <i className="fa-solid fa-magnifying-glass text-gray-400"></i>

        <input
          type="search"
          placeholder="Search for a country..."
          className="w-full outline-none bg-transparent"
          value={search}
           onChange={(e) => setSearch(e.target.value)}
          style={{
            color: "var(--Text)",
          }}
          
        />
      </div>

      {/* Filter */}
      <div
        className="px-4 py-3 rounded-md shadow-md w-48"
        style={{
         
          color: "var(--Text)",
        }}
      >
        <select
          className="w-full bg-transparent outline-none"
           value={region}
           onChange={(e) => setRegion(e.target.value)}
           style={{
          backgroundColor: "var(--Background)"
          }}
           
          
        >
          <option value="">Filter by Region</option>
          <option value="Africa">Africa</option>
          <option value="Americas">Americas</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Oceania">Oceania</option>
        </select>
      </div>

    </div>
  );
}