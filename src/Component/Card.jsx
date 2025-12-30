import React from 'react'

const Card = ({ theme,countryData }) => {

    return (
    <div
      className={`
        rounded-xl overflow-hidden cursor-pointer
        transition-transform duration-300 hover:scale-105
        flex flex-col justify-center items-center inset-shadow-zinc-900 shadow-white
        w-50
        ${
          theme
            ? "bg-gray-800 text-white shadow-lg"
            : "bg-white text-gray-900 shadow-md"
        }
      `}
    >
      {/* Flag */}
      <img
        src={countryData.flags.svg}
        alt="Antigua and Barbuda Flag"
        className="w-full h-40 object-cover"
        />
        

      {/* Content */}
      <div className="p-5 space-y-2">
        <h1 className="text-xl font-bold">
          {countryData.name.common}
        </h1>

        <p className="text-sm">
          <span className="font-semibold">Population:</span>{" "}
          {countryData.population}
        </p>

        <p className="text-sm">
          <span className="font-semibold">Region:</span>{" "}
          {countryData.region}
        </p>

        <p className="text-sm">
          <span className="font-semibold">Sub-Region:</span>{" "}
          {countryData.subregion}
        </p>

        <p className="text-sm">
          <span className="font-semibold">Capital:</span>{" "}
          {countryData.capital[0]}
        </p>
      </div>
    </div>
  )
}

export default Card
