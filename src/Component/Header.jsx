import React from 'react'
import { CiSun } from "react-icons/ci"
import { FaMoon } from "react-icons/fa"

const Header = ({ theme, setTheme }) => {
  return (
    <div
      className={`${
        theme ?  "bg-gray-100 text-gray-700 " :"bg-blue-950 text-white"
      } flex justify-between p-5 border-b border-gray-700`}
    >
      <div className="text-2xl font-bold">
        Where is the world?
      </div>

      <div className="flex gap-4 items-center">
        <button
          className="text-xl cursor-pointer hover:scale-125 transition-all duration-200"
          onClick={() => setTheme(!theme)}
        >
          {theme ? <FaMoon /> : <CiSun />}
        </button>

        <span className="text-md font-medium">
          {theme ? "Dark mode" : "Light mode"}
        </span>
      </div>
    </div>
  )
}

export default Header
