import {
  Cloud,
  Droplets,
  Wind,
  Sun,
  CloudRain
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

import indiaBg from "@/assets/indiaBg.png";
import aqiMascot from "@/assets/aqi-mascot.png";
import cryImg from "@/assets/cry.png";

const AQICard = ({
  aqi,
  pm25,
  pm10,
  status,
  statusColor,
  humidity,
  windSpeed,
  temperature,
  weatherCondition,
}) => {
  const getAQIColor = (value) => {
    if (value <= 50) return "aqi-good";
    if (value <= 100) return "aqi-moderate";
    if (value <= 150) return "aqi-poor";
    if (value <= 200) return "aqi-unhealthy";
    if (value <= 300) return "aqi-severe";
    return "aqi-hazardous";
  };

  const getAQILabel = (value) => {
    if (value <= 50) return "Good";
    if (value <= 100) return "Moderate";
    if (value <= 150) return "Poor";
    if (value <= 200) return "Unhealthy";
    if (value <= 300) return "Severe";
    return "Hazardous";
  };

  const getWeatherIcon = (condition) => {
    if (!condition) return <Cloud className="h-8 w-8 text-gray-400" />;
    switch (condition) {
      case "Sunny":
        return <Sun className="h-8 w-8 text-yellow-500" />;
      case "Rainy":
        return <CloudRain className="h-8 w-8 text-blue-500" />;
      case "Windy":
        return <Wind className="h-8 w-8 text-gray-500" />;
      case "Cloudy":
      default:
        return <Cloud className="h-8 w-8 text-gray-400" />;
    }
  };

  return (
    <Card className="relative overflow-hidden">
      <CardContent className="p-0">
        <div
          className="relative p-8 bg-cover bg-center"
          style={{
            backgroundImage: `url(${indiaBg})`,
          }}
        >
          {/* Overlay with opacity */}
          <div className="absolute inset-0 bg-black opacity-60 pointer-events-none"></div>

          {/* Content with higher z-index */}
          <div className="relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
              {/* AQI Section */}
              <div className="text-center lg:text-left">
                <div className="mb-2 bg-red-600 w-20 flex items-center justify-center rounded-md p-2">
                  <span className="text-md text-white font-bold">Live AQI</span>
                </div>
                <div className={`text-6xl font-bold text-${getAQIColor(aqi ?? 0)} mb-2`}>
                  {aqi ?? "N/A"}
                </div>
                <div className="mb-4">
                  <div className="text-sm font-bold text-gray-300 mb-1">Air Quality is</div>
                  <div className={`text-2xl font-semibold text-${getAQIColor(aqi ?? 0)}`}>
                    {getAQILabel(aqi ?? 0)}
                  </div>
                </div>

                {/* PM Values */}
                <div className="space-y-2 mb-6">
                  <div className="flex text-sm">
                    <span className="text-primary font-medium">PM₁₀ : </span>
                    <span className="font-bold text-gray-300">&nbsp;{pm10 ?? "--"} µg/m³</span>
                  </div>
                  <div className="flex text-sm">
                    <span className="text-primary font-medium">PM₂.₅ : </span>
                    <span className="font-bold text-gray-300">&nbsp;{pm25 ?? "--"} µg/m³</span>
                  </div>
                </div>

                {/* AQI Scale */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-aqi-good">Good</span>
                    <span className="text-aqi-moderate">Moderate</span>
                    <span className="text-aqi-poor">Poor</span>
                    <span className="text-aqi-unhealthy">Unhealthy</span>
                    <span className="text-aqi-severe">Severe</span>
                    <span className="text-aqi-hazardous">Hazardous</span>
                  </div>
                  <div className="flex text-xs text-muted-foreground">
                    <span className="flex-1 text-gray-300">0</span>
                    <span className="flex-1 text-center text-gray-300">50</span>
                    <span className="flex-1 text-center text-gray-300">100</span>
                    <span className="flex-1 text-center text-gray-300">150</span>
                    <span className="flex-1 text-center text-gray-300">200</span>
                    <span className="flex-1 text-center text-gray-300">300</span>
                    <span className="flex-1 text-right text-gray-300">301+</span>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden bg-gradient-to-r from-aqi-good via-aqi-moderate via-aqi-poor via-aqi-unhealthy via-aqi-severe to-aqi-hazardous"></div>
                </div>
              </div>
              <div className="flex justify-center">
                <img
                  src={status==='Good'?aqiMascot:cryImg}
                  alt="AQI Mascot"
                  className="h-32 w-32 object-cover rounded-full border-2 border-white shadow-md"
                />
              </div>

              <div className="text-center lg:text-right">
                <div className="mb-4">
                  <div className="flex items-center justify-center lg:justify-end space-x-2 mb-2">
                    {getWeatherIcon(weatherCondition)}
                    <span className="text-3xl font-bold text-gray-300">{temperature ?? "--"}°C</span>
                  </div>
                  <div className="text-sm text-muted-foreground mb-1 text-gray-200">
                    {weatherCondition ?? "N/A"}
                  </div>
                  <div className="text-sm text-muted-foreground text-gray-200">nearby</div>
                </div>

                {/* Weather Details */}
                <div className="space-y-3">
                  <div className="flex items-center justify-center lg:justify-end space-x-2">
                    <Droplets className="h-4 w-4 text-weather-blue" />
                    <span className="text-sm text-gray-300">Humidity</span>
                    <span className="font-medium text-gray-300">{humidity ?? "--"} %</span>
                  </div>
                  <div className="flex items-center justify-center lg:justify-end space-x-2">
                    <Wind className="h-4 w-4 text-weather-blue" />
                    <span className="text-sm text-gray-300">Wind Speed</span>
                    <span className="font-medium text-gray-300">{windSpeed ?? "--"} km/h</span>
                  </div>
                </div>
              </div>

              {/* Empty third column removed */}
            </div>


          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AQICard;



