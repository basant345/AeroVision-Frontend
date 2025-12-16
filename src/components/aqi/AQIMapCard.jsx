import { MapContainer, TileLayer, Popup, CircleMarker } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import { useMemo } from "react";
import { RecenterMap } from "./RecenterMap";
import { STATIONS } from "../utils/stations";

const AQI_COLOR_MAP = {
  Good: "green",
  Satisfactory: "yellow",
  "Moderately Polluted": "orange",
  Poor: "red",
  "Very Poor": "purple",
  Severe: "maroon",
  default: "gray",
};

const getAqiCategory = (aqiStr) => {
  if (!aqiStr || aqiStr === "ID") return "default";
  const aqi = parseFloat(aqiStr);
  if (isNaN(aqi)) return "default";
  if (aqi <= 50) return "Good";
  if (aqi <= 100) return "Satisfactory";
  if (aqi <= 200) return "Moderately Polluted";
  if (aqi <= 300) return "Poor";
  if (aqi <= 400) return "Very Poor";
  return "Severe";
};

export default function AQIMapCard() {
  const lastCityName = localStorage.getItem("lastCityName") || "";
  const storedAqiData = JSON.parse(localStorage.getItem("stationAqiData") || "[]");

  const cityStations = useMemo(() => {
    if (!lastCityName) return [];
    return STATIONS.filter((st) =>
      st.station_name.toLowerCase().includes(lastCityName.toLowerCase())
    );
  }, [lastCityName]);

  const firstValidStation = useMemo(
    () => cityStations.find((s) => s.station_lat && s.station_long),
    [cityStations]
  );

  const lat = parseFloat(firstValidStation?.station_lat || 0);
  const lon = parseFloat(firstValidStation?.station_long?.trim() || 0);
  const hasValidCoords = lat !== 0 && lon !== 0;

  const aqiMap = useMemo(() => {
    const map = {};
    storedAqiData.forEach((s) => {
      map[s.station_id ?? s.stationId] = s.aqi;
    });
    return map;
  }, [storedAqiData]);

  return (
    <Card className="sticky top-24">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="text-primary font-semibold">City</div>
            <span className="text-sm">Map</span>
          </div>
          <Button variant="ghost" size="sm">
            <ExternalLink className="h-4 w-4" />
          </Button>
        </div>

        <div className="relative rounded-lg overflow-hidden" style={{ height: "400px" }}>
          {hasValidCoords ? (
            <MapContainer
              center={[lat, lon]}
              zoom={10}
              scrollWheelZoom={false}
              style={{ height: "100%", width: "100%" }}
            >
              <TileLayer
                attribution='&copy; <a href="https://openstreetmap.org">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <RecenterMap lat={lat} lon={lon} />

              {cityStations.map((station) => {
                const sLat = parseFloat(station.station_lat.trim());
                const sLon = parseFloat(station.station_long.trim());
                if (isNaN(sLat) || isNaN(sLon)) return null;

                const aqiRaw = aqiMap[station.station_id] ?? "ID";
                const category = getAqiCategory(aqiRaw);
                const color = AQI_COLOR_MAP[category] || AQI_COLOR_MAP.default;

                return (
                  <CircleMarker
                    key={`${station.station_id}-${category}`}
                    center={[sLat, sLon]}
                    radius={12}
                    fillOpacity={0.7}
                    fillColor={color}
                    color={color}
                  >
                    <Popup>
                      <div className="flex flex-col items-center">
                        <strong>{station.arealocation}</strong>
                        <span>AQI: {aqiRaw === "ID" ? "N/A" : aqiRaw}</span>
                        <span>Category: {category}</span>
                      </div>
                    </Popup>
                  </CircleMarker>
                );
              })}
            </MapContainer>
          ) : (
            <div className="flex items-center justify-center h-full text-sm text-gray-500">
              Loading map...
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
