import { useParams } from "react-router-dom";
import Header from "@/components/layout/Header";
import Breadcrumb from "@/components/layout/Breadcrumb";
import PollutantChip from "@/components/pollutant/PollutantChip";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  Cell,
  CartesianGrid
} from "recharts";
import { useContext } from "react";
import AppContext from "../context/AppContext";
import AQIScale from "@/components/aqi/AQIScale";
import Footer from "./Footer";

// ✅ Molecular weights for gas conversion
const molecularWeights = {
  'O₃': 48.00,
  'CO': 28.01,
  'SO₂': 64.06,
  'NO₂': 46.01,
};

// ✅ Conversion logic (µg/m³ → ppb)
const convertToPPB = (shortName, value) => {
  const mw = molecularWeights[shortName];
  if (!mw) return value;
  return parseFloat(((value * 24.45) / mw).toFixed(2));
};

const PollutantDetail = () => {
  const { aqidata } = useContext(AppContext);
  const { pollutant } = useParams();

  const pollutantKey = pollutant === "pm25" ? "pm2_5" : pollutant;
  const forecastData = aqidata?.predictions?.[pollutantKey] ?? [];

  const pollutantConfig = {
    pm25: {
      name: "PM₂.₅ (Particulate Matter)",
      shortName: "PM₂.₅",
      unit: "µg/m³",
      description: "Fine particles with diameter less than 2.5 micrometers",
      healthEffects: [
        "Respiratory issues",
        "Cardiovascular problems",
        "Reduced lung function",
        "Increased risk of heart attacks"
      ]
    },
    pm10: {
      name: "PM₁₀ (Particulate Matter)",
      shortName: "PM₁₀",
      unit: "µg/m³",
      description: "Particles with diameter less than 10 micrometers",
      healthEffects: [
        "Respiratory irritation",
        "Coughing and sneezing",
        "Reduced lung function",
        "Asthma aggravation"
      ]
    },
    co: {
      name: "CO (Carbon Monoxide)",
      shortName: "CO",
      unit: "µg/m³",
      description: "Colorless, odorless gas produced by incomplete combustion",
      healthEffects: [
        "Reduces oxygen delivery",
        "Headaches and dizziness",
        "Fatigue",
        "Heart problems"
      ]
    },
    so2: {
      name: "SO₂ (Sulfur Dioxide)",
      shortName: "SO₂",
      unit: "µg/m³",
      description: "Gas produced by burning fossil fuels containing sulfur",
      healthEffects: [
        "Respiratory problems",
        "Eye irritation",
        "Throat irritation",
        "Breathing difficulties"
      ]
    },
    no2: {
      name: "NO₂ (Nitrogen Dioxide)",
      shortName: "NO₂",
      unit: "µg/m³",
      description: "Reddish-brown gas formed during combustion processes",
      healthEffects: [
        "Respiratory infections",
        "Lung irritation",
        "Reduced lung function",
        "Increased asthma attacks"
      ]
    },
    o3: {
      name: "O₃ (Ozone)",
      shortName: "O₃",
      unit: "µg/m³",
      description: "Ground-level ozone formed by chemical reactions",
      healthEffects: [
        "Chest pain",
        "Coughing and throat irritation",
        "Airway inflammation",
        "Reduced lung function"
      ]
    }
  };

  const config = pollutantConfig[pollutant || "pm25"];
  const shortName = config?.shortName;

  const today = forecastData?.[0]
    ? {
      ...forecastData[0],
      value: convertToPPB(shortName, Number(forecastData[0]?.value ?? 0))
    }
    : null;

  const nextDays = forecastData?.slice(1)?.map(d => ({
    ...d,
    value: convertToPPB(shortName, Number(d?.value ?? 0))
  })) ?? [];

  if (!config) return <div>Pollutant not found</div>;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-6">
        <Breadcrumb
          items={[
            { label: "Dashboard", href: "/" },
            { label: aqidata?.city, href: "/" },
            { label: config?.name }
          ]}
        />

        <div className="flex flex-wrap gap-3 mb-6">
          <PollutantChip pollutant="AQI" href="/" />
          <PollutantChip pollutant="PM₂.₅" isActive={pollutant === "pm25"} href="/dashboard/pm25" />
          <PollutantChip pollutant="PM₁₀" isActive={pollutant === "pm10"} href="/dashboard/pm10" />
          <PollutantChip pollutant="CO" isActive={pollutant === "co"} href="/dashboard/co" />
          <PollutantChip pollutant="SO₂" isActive={pollutant === "so2"} href="/dashboard/so2" />
          <PollutantChip pollutant="NO₂" isActive={pollutant === "no2"} href="/dashboard/no2" />
          <PollutantChip pollutant="O₃" isActive={pollutant === "o3"} href="/dashboard/o3" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <h1 className="text-3xl font-bold mb-2">
              {aqidata?.city} {config?.name} | Air Pollution
            </h1>
            <p className="text-muted-foreground mb-6">
              Real-time {config?.name} pollution level in {aqidata?.city} with health effects and forecast.
            </p>

            <Card
              className="mb-6"
              style={{
                backgroundColor:
                  today?.color === "yellow"
                    ? "#F0CF51"
                    : today?.color === "green"
                      ? "#70C03D"
                      : today?.color ?? "#999",
                color:
                  today?.color === "yellow" || today?.color === "#70C03D"
                    ? "#000"
                    : "#fff",
              }}
            >
              <CardHeader>
                <CardTitle className="font-bold">About {config?.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-sm">{config?.description}</p>

                <div className="mb-4 font-semibold">
                  <h4 className="inline-block px-3 py-1 text-sm font-semibold bg-white/10 rounded-md tracking-wide shadow-sm">
                    Health Effects
                  </h4>
                  <ul className="mt-2 list-disc list-inside space-y-1 text-sm">
                    {config?.healthEffects?.map((effect, idx) => (
                      <li key={idx}>{effect}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 p-4 bg-white/10 border border-white/10 rounded-lg space-y-1">
                  <div className="text-lg font-bold">{today?.day} ({today?.date})</div>
                  <div><span className="font-medium">AQI:</span> {today?.aqi}</div>
                  <div>
                    <span className="font-medium">Value:</span> {today?.value} {molecularWeights[shortName] ? "ppb" : config?.unit}
                  </div>
                  <div className="text-sm italic font-bold">{today?.warning}</div>

                  {/* AQI Scale */}
                  <div className="w-96 py-5">
                    <div className="flex justify-between text-xs">
                      <span className="font-bold text-green-700">Good</span>
                      <span className="font-bold text-yellow-900">Moderate</span>
                      <span className="font-bold text-aqi-poor">Poor</span>
                      <span className="font-bold text-aqi-unhealthy">Unhealthy</span>
                      <span className="font-bold text-aqi-severe">Severe</span>
                      <span className="font-bold text-aqi-hazardous">Hazardous</span>
                    </div>
                    <div className="flex text-xs text-muted-foreground">
                      <span className="flex-1 font-bold text-black">0</span>
                      <span className="flex-1 font-bold text-center text-black">50</span>
                      <span className="flex-1 font-bold text-center text-black">100</span>
                      <span className="flex-1 font-bold text-center text-black">150</span>
                      <span className="flex-1 font-bold text-center text-black">200</span>
                      <span className="flex-1 font-bold text-center text-black">300</span>
                      <span className="flex-1 font-bold text-right text-black">301+</span>
                    </div>
                    <div className="h-2 rounded-full overflow-hidden bg-gradient-to-r from-aqi-good via-aqi-moderate via-aqi-poor via-aqi-unhealthy via-aqi-severe to-aqi-hazardous"></div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg rounded-2xl border border-gray-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-semibold text-gray-800">
                  {config?.name} Forecast (Next 6 Days)
                </CardTitle>
              </CardHeader>

              <CardContent className="h-[320px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={nextDays} barCategoryGap="20%">
                    {/* grid */}
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />

                    {/* axis */}
                    <XAxis
                      dataKey="day"
                      tick={{ fill: "#6b7280", fontSize: 12 }}
                      axisLine={{ stroke: "#d1d5db" }}
                      tickLine={false}
                    />
                    <YAxis
                      domain={[0, (dataMax) => Math.ceil(dataMax + 10)]}
                      tick={{ fill: "#6b7280", fontSize: 12 }}
                      axisLine={{ stroke: "#d1d5db" }}
                      tickLine={false}
                    />

                    {/* tooltip */}
                    <Tooltip
                      cursor={{ fill: "rgba(0,0,0,0.05)" }}
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const d = payload?.[0]?.payload;
                          return (
                            <div className="bg-white p-3 rounded-lg shadow-md border text-sm">
                              <div className="font-semibold text-gray-800">
                                {d?.day} <span className="text-gray-500">({d?.date})</span>
                              </div>
                              <div className="mt-1">
                                <span className="font-medium">Value:</span>{" "}
                                {d?.value} {molecularWeights[shortName] ? "ppb" : config?.unit}
                              </div>
                              {d?.warning && (
                                <div className="text-xs text-red-500 mt-1">{d?.warning}</div>
                              )}
                            </div>
                          );
                        }
                        return null;
                      }}
                    />

                    {/* bars */}
                    <Bar
                      dataKey="value"
                      radius={[10, 10, 0, 0]}
                      barSize={28}
                    >
                      {nextDays?.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={
                            entry?.color?.toLowerCase() === "green"
                              ? "url(#greenGradient)"
                              : entry?.color?.toLowerCase() === "yellow"
                                ? "url(#yellowGradient)"
                                : "url(#defaultGradient)"
                          }
                        />
                      ))}
                    </Bar>

                    {/* gradients */}
                    <defs>
                      <linearGradient id="greenGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#34d399" />
                        <stop offset="100%" stopColor="#059669" />
                      </linearGradient>
                      <linearGradient id="yellowGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#facc15" />
                        <stop offset="100%" stopColor="#ca8a04" />
                      </linearGradient>
                      <linearGradient id="defaultGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#60a5fa" />
                        <stop offset="100%" stopColor="#2563eb" />
                      </linearGradient>
                    </defs>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <AQIScale />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default PollutantDetail;
