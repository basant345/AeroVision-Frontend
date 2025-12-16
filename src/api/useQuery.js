import { useMutation } from "@tanstack/react-query";
import axios from "axios";

// Fetch AQI data
const fetchAQI = async (city) => {
  const { data } = await axios.post(`${process.env.backend_url}/predict`, { city });
  return data;
};

// Fetch weather forecast data
const fetchWeatherForecast = async (city) => {
  const { data } = await axios.post(`${process.env.backend_url}/weather`, { city });
  return data;
};

// useMutation hook for AQI
export const useAqiMutation = () => {
  return useMutation({
    mutationFn: fetchAQI,
  });
};

// useMutation hook for weather forecast
export const useWeatherForecastMutation = () => {
  return useMutation({
    mutationFn: fetchWeatherForecast,
  });
};



export const fetchStationAQI = async (stationId) => {
  try {
    // Backend proxy call instead of direct EnvAlert API
    const { data } = await axios.get(
      `${process.env.backend_url}/api/station/${stationId}`
    );

    if (!data || !data.length) {
      const dataError = new Error("No data received for station");
      dataError.code = "DATA_ERROR";
      throw dataError;
    }

    return {
      stationId,
      ...data[0], // EnvAlert API returns a list
      fetchedAt: new Date().toISOString(),
      fetchedTime: Date.now(),
    };
  } catch (error) {
    console.error(`Error fetching AQI for station ${stationId}:`, error.message);
    return {
      stationId,
      error: true,
      errorMessage: error.message,
      fetchedAt: new Date().toISOString(),
    };
  }
};

// Multiple stations fetch remains same
export const fetchMultipleStationsAQI = async (stationIds) => {
  try {
    const promises = stationIds.map((id) => fetchStationAQI(id));
    const results = await Promise.allSettled(promises);

    return results.map((result, index) => {
      if (result.status === "fulfilled") {
        return result.value;
      } else {
        return {
          stationId: stationIds[index],
          error: true,
          errorMessage: result.reason?.message || "Unknown error",
          fetchedAt: new Date().toISOString(),
        };
      }
    });
  } catch (error) {
    console.error("Error fetching multiple stations AQI:", error);

    return stationIds.map((id) => ({
      stationId: id,
      error: true,
      errorMessage: "Failed to fetch station data",
      fetchedAt: new Date().toISOString(),
    }));
  }
};



// SINGLE station mutation
export const useStationAqiMutation = () => {
  return useMutation({
    mutationFn: fetchStationAQI,
  });
};

// MULTIPLE stations mutation
export const useMultipleStationsAqiMutation = () => {
  return useMutation({
    mutationFn: (stationIds) => fetchMultipleStationsAQI(stationIds),
  });
};
