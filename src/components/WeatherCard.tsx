import { type WeatherResponse } from "../types/weather";

interface WeatherCardProps {
  weather: WeatherResponse;
}

const WeatherCard: React.FC<WeatherCardProps> = ({ weather }) => {
  return (
    <>
      <div className="bg-white p-6 rounded-xl shadow-md w-80 text-center">
        <h2 className="text-2xl font-semibold">{weather.name}</h2>

        <p className="text-gray-500 capitalize">
          {weather.weather[0].description}
        </p>

        <h3 className="text-4xl font-bold my-4">
          {Math.round(weather.main.temp)}°C
        </h3>

        <div className="flex justify-between text-sm text-gray-600">
          <span>💧 {weather.main.humidity}%</span>
          <span>🌬️ {weather.wind.speed} km/h</span>
        </div>
      </div>
    </>
  );
};

export default WeatherCard;
