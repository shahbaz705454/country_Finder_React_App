import { useState, useEffect } from "react";
import "./App.css";
import Header from "./Component/Header";
import FilterSection from "./Component/FilterSection";
import axios from "axios";
import Card from "./Component/Card";

function App() {
  const [theme, setTheme] = useState(true);
  const [search, setSearch] = useState("");
  const [searchRegion, setSearchRegion] = useState("");
  const [countryData, setCountryData] = useState([]);

  const getData = async () => {
    const data = await axios.get(
      "https://restcountries.com/v3.1/all?fields=name,capital,region,subregion,population,flags"
    );
    setCountryData(data.data);
  };

  useEffect(() => {
    getData();
  }, []);
  
  console.log(countryData);

  console.log(searchRegion)
  return (
    <div
      className={`${
        theme ? "bg-gray-100" : "bg-blue-950"
      } transition-all duration-500 h-full min-h-screen`}
    >
      <Header theme={theme} setTheme={setTheme}></Header>
      <FilterSection search={search} searchRegion={searchRegion} setSearchRegion={setSearchRegion} setSearch={setSearch}></FilterSection>
      <div className="flex gap-10 p-5 flex-wrap justify-center items-center">
        {countryData
          .filter((country) =>
            country.name.common.toLowerCase().includes(search.toLowerCase()) && country.region.toLowerCase().includes(searchRegion.toLocaleLowerCase())
          )
          .map((country, idx) => (
            <Card key={idx} countryData={country} />
          ))}
      </div>
    </div>
  );
}

export default App;
