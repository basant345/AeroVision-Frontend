import { useContext, useState } from "react";
import { ArrowUpDown, MapPin, ExternalLink } from "lucide-react";
import Header from "@/components/layout/Header";
import Breadcrumb from "@/components/layout/Breadcrumb";
import TabNavigation from "@/components/dashboard/TabNavigation";
import PollutantChip from "@/components/pollutant/PollutantChip";
import AQICard from "@/components/aqi/AQICard";
import PollutantCard from "@/components/pollutant/PollutantCard";
import AQIForecast from "@/components/aqi/AQIForecast";
import WeatherForecast from "@/components/weather/WeatherForecast";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { pollutantIcons, getAQIStatus } from "@/data/mockData";
import AppContext from "../context/AppContext";
import AQIMapCard from "../components/aqi/AQIMapCard";
import Footer from "./Footer";
const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("aqi");
  const { aqidata, weatherData } = useContext(AppContext);

  const todayAqiData = aqidata?.overall_daily_aqi.find(day => day.day === "Today");
  const todayPM25 = aqidata?.predictions?.pm2_5?.find(item => item.day === "Today");
  const todayPM10 = aqidata?.predictions?.pm10?.find(item => item.day === "Today");
  const todayWeather = weatherData?.forecast?.find(item => item.day === "Today");


  const pollutants = [
    { name: "Particulate Matter", shortName: "PM₂.₅", value: aqidata?.today_pollutants[0]?.value, unit: "µg/m³", icon: pollutantIcons.pm25, color: "green", href: "/dashboard/pm25" },
    { name: "Particulate Matter", shortName: "PM₁₀", value: aqidata?.today_pollutants[1]?.value, unit: "µg/m³", icon: pollutantIcons.pm10, color: "yellow", href: "/dashboard/pm10" },
    { name: "Carbon Monoxide", shortName: "CO", value: aqidata?.today_pollutants[5]?.value, unit: "µg/m³", icon: pollutantIcons.co, color: "red", href: "/dashboard/co" },
    { name: "Sulfur Dioxide", shortName: "SO₂", value: aqidata?.today_pollutants[3]?.value, unit: "µg/m³", icon: pollutantIcons.so2, color: "blue", href: "/dashboard/so2" },
    { name: "Nitrogen Dioxide", shortName: "NO₂", value: aqidata?.today_pollutants[2]?.value, unit: "µg/m³", icon: pollutantIcons.no2, color: "purple", href: "/dashboard/no2" },
    { name: "Ozone", shortName: "O₃", value: aqidata?.today_pollutants[4]?.value, unit: "µg/m³", icon: pollutantIcons.o3, color: "orange", href: "/dashboard/o3" }
  ];

  const columns = [
    {
      accessorKey: "city",
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="h-auto p-0 font-semibold"
        >
          City
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      cell: ({ row }) => (
        <div>
          <div className="font-medium">{row.getValue("city")}</div>
          <div className="text-sm text-muted-foreground">{row.original.state}</div>
        </div>
      ),
    },
    {
      accessorKey: "aqi",
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="h-auto p-0 font-semibold"
        >
          AQI
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      cell: ({ row }) => {
        const aqi = row.getValue("aqi");
        const { status, color } = getAQIStatus(aqi);
        return (
          <div className="flex items-center space-x-2">
            <div className="font-bold text-lg">{aqi}</div>
            <Badge variant="secondary" className={`text-${color}`}>
              {status}
            </Badge>
          </div>
        );
      },
    },
    {
      accessorKey: "pm25",
      header: "PM2.5",
      cell: ({ row }) => <span>{row.getValue("pm25")} µg/m³</span>,
    },
    {
      accessorKey: "pm10",
      header: "PM10",
      cell: ({ row }) => <span>{row.getValue("pm10")} µg/m³</span>,
    },
    {
      accessorKey: "lastUpdated",
      header: "Last Updated",
      cell: ({ row }) => (
        <span className="text-sm text-muted-foreground">
          {row.getValue("lastUpdated")}
        </span>
      ),
    },
    {
      id: "actions",
      cell: ({ row }) => (
        <Button variant="ghost" size="sm">
          <ExternalLink className="h-4 w-4" />
        </Button>
      ),
    },
  ];
  const getWeatherCondition = ({ precipitation_mm, max_wind_speed_kmh, max_temp }) => {
    if (precipitation_mm > 5) return "Rainy";
    if (max_wind_speed_kmh > 15) return "Windy";
    if (max_temp >= 30) return "Sunny";
    return "Cloudy";
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-6">
        <Breadcrumb items={[{ label: "Dashboard" }, { label: aqidata?.city }]} />

        <div className="flex flex-wrap gap-3 mb-6">
          <PollutantChip pollutant="AQI" isActive={true} href="/" />
          <PollutantChip pollutant="PM2.5" href="/dashboard/pm25" />
          <PollutantChip pollutant="PM10" href="/dashboard/pm10" />
          <PollutantChip pollutant="CO" href="/dashboard/co" />
          <PollutantChip pollutant="SO₂" href="/dashboard/so2" />
          <PollutantChip pollutant="NO₂" href="/dashboard/no2" />
          <PollutantChip pollutant="O₃" href="/dashboard/o3" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <div className="mb-6">
              <h1 className="text-3xl font-bold mb-2">
                {aqidata?.city} Air Quality Index (AQI) | Air Pollution
              </h1>
              <p className="text-muted-foreground">
                Real-time PM₂.₅, PM₁₀ air pollution level in {aqidata?.city}
              </p>
            </div>

            <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />

            {activeTab === "aqi" && (
              <div className="space-y-6">
                <AQICard
                  aqi={todayAqiData?.aqi}
                  pm25={todayPM25?.value}
                  pm10={todayPM10?.value}
                  status={todayAqiData?.category}
                  statusColor={todayAqiData?.color}
                  humidity={todayWeather?.precipitation_mm}
                  windSpeed={todayWeather?.max_wind_speed_kmh}
                  temperature={todayWeather?.max_temp}
                  weatherCondition={
                    todayWeather ? getWeatherCondition(todayWeather) : "Unknown"
                  }
                />


                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold">
                      Major Air Pollutants
                      <span className="text-sm font-normal text-muted-foreground ml-2">{aqidata?.city}</span>
                    </h2>

                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {pollutants.map((pollutant, index) => (
                      <PollutantCard key={index} {...pollutant} />
                    ))}
                  </div>
                </div>


              </div>
            )}

            {activeTab === "weather" && (
              <div className="space-y-6">
                <WeatherForecast />

              </div>
            )}

            {activeTab === "aqi-forecast" && (
              <AQIForecast />
            )}
          </div>

          <div className="lg:col-span-1">
            <AQIMapCard />

          </div>
        </div>
      </div>
      <Footer/>
    </div>
  );
};

export default Dashboard;
