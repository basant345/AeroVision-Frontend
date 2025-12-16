// utils/fetchStationAqiUtil.js
import { STATIONS } from "@/components/utils/stations";

export async function fetchStationAqiUtil(cityName, mutateAsyncFn) {
  if (!cityName) return;

  const cityStations = STATIONS.filter((st) =>
    st.station_name.toLowerCase().includes(cityName.toLowerCase())
  );

  const stationIds = cityStations.map((st) => st.station_id);

  if (stationIds.length === 0) {
    console.log("No stations found for:", cityName);
    return;
  }

  // ---------------------- FIX ----------------------
  const data = await mutateAsyncFn(stationIds);
  // --------------------------------------------------


  localStorage.setItem("stationAqiData", JSON.stringify(data));
  localStorage.setItem("lastCityName", cityName);

  return data;
}
