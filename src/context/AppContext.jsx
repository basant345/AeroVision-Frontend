import { createContext, useContext, useState, useEffect } from "react";

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [aqidata, setAqiData] = useState(() => {
    const saved = localStorage.getItem("aqiData");
    return saved ? JSON.parse(saved) : null;
  });

  const [weatherData, setWeatherData] = useState(() => {
    const saved = localStorage.getItem("weatherData");
    return saved ? JSON.parse(saved) : null;
  });

  // Optional: Keep localStorage in sync if state changes
  useEffect(() => {
    if (aqidata) localStorage.setItem("aqiData", JSON.stringify(aqidata));
  }, [aqidata]);

  useEffect(() => {
    if (weatherData) localStorage.setItem("weatherData", JSON.stringify(weatherData));
  }, [weatherData]);

  return (
    <AppContext.Provider value={{ loading, setLoading, aqidata, setAqiData, weatherData, setWeatherData }}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContext;
