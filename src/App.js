import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(
      "https://countries-search-data-prod-812920491762.asia-south1.run.app/countries"
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch countries");
        }
        return res.json();
      })
      .then((data) => setCountries(data))
      .catch((err) => {
        console.error("Error fetching countries:", err);
        setError("Unable to load countries");
      });
  }, []);

  const filteredCountries = countries.filter((country) =>
    country?.common?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <h2>Countries Search</h2>
      <input
        type="text"
        placeholder="Search for countries..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="searchBar"
      />

      {error && <p className="error">{error}</p>}

      <div className="countriesGrid">
        {filteredCountries.map((country, index) => (
          <div key={index} className="countryCard">
            <img src={country.png} alt={country.common} />
            <p>{country.common}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
