import React from 'react'
import { CiSearch } from "react-icons/ci"

const FilterSection = ({
  theme,
  search,
  setSearch,
  searchRegion,
  setSearchRegion
}) => {
  return (
    <div className="flex  md:flex-row gap-6 p-5 justify-between">

      {/* 🔍 Search Bar */}
      <div className="relative w-fit  max-w-md">
        <CiSearch
          className={`absolute left-4 top-1/2 -translate-y-1/2 text-xl
            ${theme ? "text-gray-400" : "text-gray-500"}
          `}
        />

        <input
          type="text"
          placeholder="Search for a country..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={`
            w-full pl-12 pr-4 py-3 rounded-lg outline-none
            border shadow-sm transition
            ${
              theme
                ? "bg-gray-800 text-white placeholder-gray-400 border-gray-700"
                : "bg-white text-gray-900 placeholder-gray-500 border-gray-300"
            }
            focus:ring-2 focus:ring-blue-400
          `}
        />
      </div>

      {/* 🌍 Region Filter */}
      <select
        value={searchRegion}
        onChange={(e)=>{setSearchRegion(e.target.value)}}
        
        className={`
          w-56 px-4 py-3 rounded-lg outline-none border shadow-sm
          ${
            theme
              ? "bg-gray-800 text-white border-gray-700"
              : "bg-white text-gray-900 border-gray-300"
          }
        `}
      >
        <option value="">Filter by Region</option>
        <option value="Africa">Africa</option>
        <option value="Americas">Americas</option>
        <option value="Asia">Asia</option>
        <option value="Europe">Europe</option>
        <option value="Oceania">Oceania</option>
      </select>

    </div>
  )
}

export default FilterSection
