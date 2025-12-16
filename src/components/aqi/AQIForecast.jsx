import { Calendar, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getAQIStatus } from "@/data/mockData";
import { useContext } from "react";
import AppContext from "@/context/AppContext";
import { motion } from "framer-motion";

const AQIForecast = () => {
  const { aqidata } = useContext(AppContext);
  const forecastData = aqidata?.overall_daily_aqi.filter((day) => day.day !== "Today");

  return (
    <div className="space-y-8">
      {/* Forecast Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Card className="shadow-lg rounded-xl border border-gray-200">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-lg font-semibold">
              <Calendar className="h-5 w-5 text-blue-600" />
              <span>6-Day AQI Forecast for {aqidata?.city}</span>
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Predicted air quality levels based on weather patterns and historical data
            </p>
          </CardHeader>

          <CardContent>
            <div className="grid gap-5 md:grid-cols-2">
              {forecastData?.map((day, index) => {
                const { status, color } = getAQIStatus(day?.aqi);
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.15 }}
                  >
                    <Card className="transition-all duration-300 hover:shadow-xl hover:scale-[1.02] rounded-xl">
                      <CardContent className="p-6 flex items-center justify-between">
                        {/* Date & AQI */}
                        <div className="flex items-center space-x-6">
                          <div className="text-center">
                            <div className="font-semibold text-gray-800">{day?.day}</div>
                            <div className="text-sm text-muted-foreground">{day?.date}</div>
                          </div>
                          <div className="text-center">
                            <div className={`text-3xl font-extrabold text-${color}`}>
                              {day?.aqi}
                            </div>
                            <div className="text-xs text-muted-foreground">AQI</div>
                          </div>
                        </div>

                        {/* Status */}
                        <div className="text-right">
                          <Badge
                            variant="secondary"
                            className={`bg-${color}/10 text-${color} border border-${color}/20 px-3 py-1`}
                          >
                            {day?.category}
                          </Badge>
                          <div className="text-xs text-gray-500 mt-1">{day?.warning}</div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Health Recommendations */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
      >
        <Card className="shadow-md rounded-xl border border-gray-200">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-lg font-semibold">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              <span>Health Recommendations</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                {
                  title: "Good Days (AQI 0–50)",
                  color: "green",
                  items: [
                    "Perfect for outdoor activities",
                    "Air quality is satisfactory",
                    "No health concerns",
                  ],
                },
                {
                  title: "Moderate Days (AQI 51–100)",
                  color: "yellow",
                  items: [
                    "Acceptable for most people",
                    "Sensitive individuals should limit outdoor activities",
                    "Consider wearing masks outdoors",
                  ],
                },
                {
                  title: "Poor Days (AQI 101–150)",
                  color: "orange",
                  items: [
                    "Reduce prolonged outdoor activities",
                    "Use air purifiers indoors",
                    "Wear N95 masks when outside",
                  ],
                },
                {
                  title: "Unhealthy Days (AQI 151+)",
                  color: "red",
                  items: [
                    "Avoid outdoor activities",
                    "Stay indoors with air purifiers",
                    "Consult doctor if experiencing symptoms",
                  ],
                },
              ].map((rec, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.15 }}
                  className={`p-5 rounded-lg border border-${rec.color}-200 bg-${rec.color}-50 shadow-sm`}
                >
                  <h4 className={`font-semibold text-${rec.color}-800 mb-2`}>{rec.title}</h4>
                  <ul className={`text-sm text-${rec.color}-700 space-y-1`}>
                    {rec.items.map((item, idx) => (
                      <li key={idx}>• {item}</li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default AQIForecast;
