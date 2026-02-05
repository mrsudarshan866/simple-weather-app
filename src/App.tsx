import { useState } from "react";
import WeatherCard from "./components/WeatherCard";
import { type WeatherResponse } from "./types/weather";

const API_KEY = "78e08b1fbebdbdb561bafb202a233c85";

const App: React.FC = () => {
  const [city, setCity] = useState<string>("");
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [error, setError] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    setCity(e.target.value);
  };

  const fetchWeather = async (): Promise<void> => {
    try {
      setError("");
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`,
      );
      if (!res.ok) throw new Error("City Not Found");
      const data: WeatherResponse = await res.json();
      setWeather(data);
    } catch (err) {
      setWeather(null);
      setError((err as Error).message);
    }
  };

  return (
    <>
      <div className="min-h-screen flex flex-col items-center justify-center bg-blue-100">
        <h1 className="text-3xl font-bold mb-6">🌤️ Weather App</h1>
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Enter city"
            className="px-4 py-2 rounded border"
            value={city}
            onChange={handleChange}
          />
          <button
            onClick={fetchWeather}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Search
          </button>
        </div>
        {error && <p className="text-red-500 font-bold">{error}</p>}
        {weather && <WeatherCard weather={weather} />}
      </div>
    </>
  );
};

export default App;
