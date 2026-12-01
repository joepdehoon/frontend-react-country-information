
import { useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "https://countries.dev";

function App() {

    // Opdracht 1: states
    const [countries, setCountries] = useState([]);
    const [loading, setLoading] = useState(false);

    // Opdracht 2: states
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCountry, setSelectedCountry] = useState(null);
    const [error, setError] = useState("");

    // OPDRACHT 1

    async function fetchCountries() {
        try {
            setLoading(true);

            const response = await axios.get(
                `${API_URL}/countries?fields=name,flags,population,region`
            );

            const sortedCountries = [...response.data].sort(
                (a, b) => a.population - b.population
            );

            setCountries(sortedCountries);

        } catch (error) {
            console.error("Er is iets misgegaan:", error);

        } finally {
            setLoading(false);
        }
    }

    function getRegionColor(region) {
        switch (region) {
            case "Africa":
                return "africa";
            case "Americas":
                return "americas";
            case "Asia":
                return "asia";
            case "Europe":
                return "europe";
            case "Oceania":
                return "oceania";
            default:
                return "other";
        }
    }

    // OPDRACHT 2

    // Populatie omzetten naar miljoenen
    function convertToMillions(population) {
        return Math.round(population / 1000000);
    }

    // Land zoeken
    async function searchCountry() {

        const countryName = searchTerm.trim();

        if (!countryName) return;

        try {
            setError("");
            setSelectedCountry(null);

            const response = await axios.get(
                `${API_URL}/name/${encodeURIComponent(countryName)}?fields=name,flags,population,subregion,capital,borders,topLevelDomain`
            );

            setSelectedCountry(response.data[0]);

        } catch (error) {
            setSelectedCountry(null);
            setError(`${countryName} bestaat niet. Probeer het opnieuw`);

        } finally {
            setSearchTerm("");
        }
    }

    // Zoeken met ENTER
    function handleKeyDown(event) {
        if (event.key === "Enter") {
            searchCountry();
        }
    }

    return (
        <main className="container">

            <h1>Country Information</h1>
            <p>Discover countries around the world!</p>

            {/* OPDRACHT 1 */}

            <section>
                <h2>All countries</h2>

                {countries.length === 0 && (
                    <button onClick={fetchCountries} disabled={loading}>
                        {loading ? "Loading..." : "Load all countries"}
                    </button>
                )}

                <ul className="country-list">

                    {countries.map((country) => (
                        <li key={country.name} className="country-item">

                            <img
                                src={country.flags.png}
                                alt={`Flag of ${country.name}`}
                            />

                            <div>
                                <h3 className={getRegionColor(country.region)}>
                                    {country.name}
                                </h3>

                                <p>
                                    Has a population of{" "}
                                    {country.population.toLocaleString("en-US")} people
                                </p>
                            </div>

                        </li>
                    ))}

                </ul>
            </section>

            {/* OPDRACHT 2 */}

            <section className="search-section">

                <h2>Search for a country</h2>

                <div className="search-bar">

                    <input
                        type="text"
                        placeholder="For example: Netherlands"
                        value={searchTerm}
                        onChange={(event) => setSearchTerm(event.target.value)}
                        onKeyDown={handleKeyDown}
                    />

                    <button onClick={searchCountry}>
                        Search
                    </button>

                </div>

                {/* Foutmelding */}

                {error && <p className="error">{error}</p>}

                {/* Zoekresultaat */}

                {selectedCountry && (
                    <div className="country-detail">

                        <div className="country-heading">

                            <img
                                src={selectedCountry.flags.png}
                                alt={`Flag of ${selectedCountry.name}`}
                            />

                            <h2>{selectedCountry.name}</h2>

                        </div>

                        <p>
                            {selectedCountry.name} is situated in{" "}
                            {selectedCountry.subregion} and the capital is{" "}
                            {selectedCountry.capital}.
                        </p>

                        <p>
                            It has a population of{" "}
                            {convertToMillions(selectedCountry.population)} million people
                            and it borders with{" "}
                            {selectedCountry.borders?.length || 0} neighboring countries.
                        </p>

                        <p>
                            Websites can be found on{" "}
                            {selectedCountry.topLevelDomain?.join(", ")} domain's.
                        </p>

                    </div>
                )}

            </section>

        </main>
    );
}

export default App;
