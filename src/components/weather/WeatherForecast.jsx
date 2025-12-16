import { CloudRain, Sun, Cloudy } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useContext } from "react";
import AppContext from "@/context/AppContext";
import weatherBg from "@/assets/weatherBg.jpg";
const WeatherForecast = () => {
  const { weatherData } = useContext(AppContext);
  const forecast = weatherData?.forecast ?? [];
  
  const today = forecast?.[0];
  const nextDays = forecast?.slice(1) ?? [];

  const getIcon = ({ precipitation_mm = 0, max_wind_speed_kmh = 0, max_temp = 0 }) => {
    if (precipitation_mm > 5) return <CloudRain className="h-6 w-6 text-blue-500" />;
    if (max_wind_speed_kmh > 15) return <Cloudy className="h-6 w-6 text-gray-500" />;
    if (max_temp >= 30) return <Sun className="h-6 w-6 text-yellow-500" />;
    return <Cloudy className="h-6 w-6 text-gray-500" />;
  };

  return (
    <Card className="bg-card shadow-md border border-border">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-primary">Weather Forecast</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="hourly" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-muted p-[6px] h-12">
            <TabsTrigger
              value="hourly"
              className="text-sm font-semibold px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Today's Weather
            </TabsTrigger>
            <TabsTrigger
              value="daily"
              className="text-sm font-semibold px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Next 3-Day Forecast
            </TabsTrigger>
          </TabsList>

          {/* Today's Weather */}
          <TabsContent value="hourly" className="mt-6">
            {today ? (
              <Card className="relative overflow-hidden shadow-lg border-none h-80">
                {/* Background Image with opacity overlay */}
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${weatherBg})` }}
                ></div>
                <div className="absolute inset-0 bg-black opacity-40"></div>

                {/* Content */}
                <CardContent className="relative p-6 flex flex-col items-center justify-center text-center space-y-4 h-full">
                  <div className="text-2xl font-medium text-indigo-100">{today?.day}</div>
                  <div className="flex justify-center text-indigo-200">
                    {getIcon({
                      precipitation_mm: today?.precipitation_mm,
                      max_wind_speed_kmh: today?.max_wind_speed_kmh,
                      max_temp: today?.max_temp,
                    })}
                  </div>
                  <div className="text-4xl font-bold text-indigo-100">
                    {today?.max_temp}° /{" "}
                    <span className="text-indigo-300 font-medium">{today?.min_temp}°</span>
                  </div>
                  <div className="text-sm text-indigo-100 bg-white/20 px-3 py-1 rounded-full shadow-sm">
                    💨 Wind: {today?.max_wind_speed_kmh} km/h &nbsp;&nbsp; ☔ Rain: {today?.precipitation_mm ?? 0} mm
                  </div>
                </CardContent>
              </Card>

            ) : (
              <p className="text-sm text-muted-foreground mt-4">No data for today.</p>
            )}
          </TabsContent>


          {/* Next 3-Day Forecast */}
          <TabsContent value="daily" className="mt-6">
            <div className="space-y-3">
              {nextDays?.map((day, index) => (
                <Card key={index} className="bg-muted hover:bg-accent/50 transition-colors border-none">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="text-blue-500">
                          {getIcon({
                            precipitation_mm: day?.precipitation_mm,
                            max_wind_speed_kmh: day?.max_wind_speed_kmh,
                            max_temp: day?.max_temp,
                          })}
                        </div>
                        <div>
                          <div className="font-semibold text-foreground">{day?.day}</div>
                          <div className="text-sm text-muted-foreground">{day?.date}</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-sm text-muted-foreground">
                          💨 {day?.max_wind_speed_kmh} km/h
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-primary">{day?.max_temp}°</span>
                          <span className="text-muted-foreground">{day?.min_temp}°</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default WeatherForecast;
