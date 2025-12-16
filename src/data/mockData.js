export const mockCitiesData = [
  {
    id: "1",
    city: "Delhi",
    state: "Delhi",
    country: "India",
    aqi: 186,
    pm25: 85,
    pm10: 145,
    co: 1.2,
    so2: 15,
    no2: 42,
    o3: 38,
    status: "Unhealthy",
    lastUpdated: "2 minutes ago"
  },
  {
    id: "2",
    city: "Mumbai",
    state: "Maharashtra",
    country: "India",
    aqi: 124,
    pm25: 58,
    pm10: 89,
    co: 0.8,
    so2: 12,
    no2: 35,
    o3: 45,
    status: "Moderate",
    lastUpdated: "5 minutes ago"
  },
  {
    id: "3",
    city: "Bangalore",
    state: "Karnataka",
    country: "India",
    aqi: 98,
    pm25: 42,
    pm10: 65,
    co: 0.6,
    so2: 8,
    no2: 28,
    o3: 52,
    status: "Moderate",
    lastUpdated: "3 minutes ago"
  },
  {
    id: "4",
    city: "Kolkata",
    state: "West Bengal",
    country: "India",
    aqi: 156,
    pm25: 72,
    pm10: 118,
    co: 1.1,
    so2: 18,
    no2: 38,
    o3: 33,
    status: "Poor",
    lastUpdated: "7 minutes ago"
  },
  {
    id: "5",
    city: "Chennai",
    state: "Tamil Nadu",
    country: "India",
    aqi: 89,
    pm25: 35,
    pm10: 58,
    co: 0.5,
    so2: 6,
    no2: 24,
    o3: 48,
    status: "Moderate",
    lastUpdated: "4 minutes ago"
  },
  {
    id: "6",
    city: "Hyderabad",
    state: "Telangana",
    country: "India",
    aqi: 112,
    pm25: 48,
    pm10: 78,
    co: 0.7,
    so2: 10,
    no2: 32,
    o3: 41,
    status: "Moderate",
    lastUpdated: "6 minutes ago"
  },
  {
    id: "7",
    city: "Pune",
    state: "Maharashtra",
    country: "India",
    aqi: 134,
    pm25: 62,
    pm10: 95,
    co: 0.9,
    so2: 14,
    no2: 36,
    o3: 39,
    status: "Moderate",
    lastUpdated: "8 minutes ago"
  },
  {
    id: "8",
    city: "Ahmedabad",
    state: "Gujarat",
    country: "India",
    aqi: 167,
    pm25: 78,
    pm10: 128,
    co: 1.0,
    so2: 16,
    no2: 41,
    o3: 35,
    status: "Poor",
    lastUpdated: "5 minutes ago"
  }
];

export const pollutantIcons = {
  pm25: "https://airquality.aqi.in/public/sensors-meta-json-v2/sensor-icons/pm25.svg",
  pm10: "https://airquality.aqi.in/public/sensors-meta-json-v2/sensor-icons/pm10.svg",
  co: "https://airquality.aqi.in/public/sensors-meta-json-v2/sensor-icons/co.svg",
  so2: "https://airquality.aqi.in/public/sensors-meta-json-v2/sensor-icons/so2.svg",
  no2: "https://airquality.aqi.in/public/sensors-meta-json-v2/sensor-icons/no2.svg",
  o3: "https://airquality.aqi.in/public/sensors-meta-json-v2/sensor-icons/o3.svg"
};

export const getAQIStatus = (aqi) => {
  if (aqi <= 50) return { status: "Good", color: "aqi-good" };
  if (aqi <= 100) return { status: "Moderate", color: "aqi-moderate" };
  if (aqi <= 150) return { status: "Poor", color: "aqi-poor" };
  if (aqi <= 200) return { status: "Unhealthy", color: "aqi-unhealthy" };
  if (aqi <= 300) return { status: "Severe", color: "aqi-severe" };
  return { status: "Hazardous", color: "aqi-hazardous" };
};
