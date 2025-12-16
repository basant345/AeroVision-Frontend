import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const TABS = ["PM₂.₅", "PM₁₀", "O₃", "CO", "SO₂", "NO₂"];

const TAB_MAP = {
  pm25: "PM₂.₅",
  pm10: "PM₁₀",
  o3: "O₃",
  co: "CO",
  so2: "SO₂",
  no2: "NO₂",
};

const DATA = {
  "PM₂.₅": [
    {
      level: "Good",
      range: "(0 to 30)",
      color: "bg-green-500",
      text: "Air quality is good. PM2.5 levels pose little or no risk.",
    },
    {
      level: "Satisfactory",
      range: "(31 to 60)",
      color: "bg-lime-500",
      text: "Air quality is acceptable. Some pollutants may be a concern for a very small number of people.",
    },
    {
      level: "Moderate",
      range: "(61 to 90)",
      color: "bg-yellow-400",
      text: "Acceptable air quality. However, sensitive individuals may experience mild respiratory symptoms.",
    },
    {
      level: "Poor",
      range: "(91 to 120)",
      color: "bg-orange-500",
      text: "High PM2.5 can cause respiratory irritation and aggravate lung disease.",
    },
    {
      level: "Severe",
      range: "(121 to 250)",
      color: "bg-red-600",
      text: "Serious risk of respiratory and cardiovascular effects. Limit outdoor exposure.",
    },
    {
      level: "Hazardous",
      range: "(250+)",
      color: "bg-red-800",
      text: "Emergency conditions. PM2.5 levels pose serious health risks to everyone.",
    },
  ],
  "PM₁₀": [
    {
      level: "Good",
      range: "(0 to 50)",
      color: "bg-green-500",
      text: "Low concentration of PM10. Air quality is safe for the general population.",
    },
    {
      level: "Satisfactory",
      range: "(51 to 100)",
      color: "bg-lime-500",
      text: "Air quality is acceptable. Sensitive groups should limit outdoor exertion.",
    },
    {
      level: "Moderate",
      range: "(101 to 250)",
      color: "bg-yellow-400",
      text: "Some sensitive individuals may experience mild respiratory symptoms.",
    },
    {
      level: "Poor",
      range: "(251 to 350)",
      color: "bg-orange-500",
      text: "Exposure to PM10 may cause coughing and breathing discomfort.",
    },
    {
      level: "Severe",
      range: "(351 to 430)",
      color: "bg-red-600",
      text: "PM10 levels very high. Avoid prolonged outdoor activities.",
    },
    {
      level: "Hazardous",
      range: "(430+)",
      color: "bg-red-800",
      text: "Everyone is at risk. Stay indoors and use air purifiers if available.",
    },
  ],
  "O₃": [
    {
      level: "Good",
      range: "(0 to 25.5 ppb)",
      color: "bg-green-500",
      text: "Low ozone concentration. No health implications.",
    },
    {
      level: "Satisfactory",
      range: "(26 to 51 ppb)",
      color: "bg-lime-500",
      text: "May cause mild respiratory symptoms in sensitive people.",
    },
    {
      level: "Moderate",
      range: "(51 to 85 ppb)",
      color: "bg-yellow-400",
      text: "Ozone can irritate lungs and trigger asthma symptoms.",
    },
    {
      level: "Poor",
      range: "(86 to 106 ppb)",
      color: "bg-orange-500",
      text: "High ozone levels can affect everyone, especially children and the elderly.",
    },
    {
      level: "Severe",
      range: "(107 to 381 ppb)",
      color: "bg-red-600",
      text: "Breathing may become uncomfortable or painful. Limit outdoor exposure.",
    },
    {
      level: "Hazardous",
      range: "(381+ ppb)",
      color: "bg-red-800",
      text: "Severe ozone pollution. Serious risk to lung function.",
    },
  ],

  "CO": [
    {
      level: "Good",
      range: "(0 to 873 ppb)",
      color: "bg-green-500",
      text: "Safe carbon monoxide levels. No symptoms expected.",
    },
    {
      level: "Satisfactory",
      range: "(960 to 1746 ppb)",
      color: "bg-lime-500",
      text: "Mild exposure might cause slight fatigue in sensitive individuals.",
    },
    {
      level: "Moderate",
      range: "(1834 to 8732 ppb)",
      color: "bg-yellow-400",
      text: "May cause headaches, dizziness, and nausea with long exposure.",
    },
    {
      level: "Poor",
      range: "(8820 to 14844 ppb)",
      color: "bg-orange-500",
      text: "High levels of CO can reduce oxygen in the blood and cause confusion.",
    },
    {
      level: "Severe",
      range: "(14931 to 29709 ppb)",
      color: "bg-red-600",
      text: "Serious effects possible. Seek fresh air immediately.",
    },
    {
      level: "Hazardous",
      range: "(29709+ ppb)",
      color: "bg-red-800",
      text: "Dangerous exposure. Can be life-threatening if inhaled in enclosed spaces.",
    },
  ],

  "NO₂": [
    {
      level: "Good",
      range: "(0 to 21 ppb)",
      color: "bg-green-500",
      text: "Air quality is optimal. No health impact chances.",
    },
    {
      level: "Satisfactory",
      range: "(22 to 43 ppb)",
      color: "bg-lime-500",
      text: "Air quality is acceptable; sensitive individuals may experience mild respiratory discomfort.",
    },
    {
      level: "Moderate",
      range: "(43 to 96 ppb)",
      color: "bg-yellow-400",
      text: "Increased risk of respiratory infections and reduced lung function in sensitive groups.",
    },
    {
      level: "Poor",
      range: "(96 to 149 ppb)",
      color: "bg-orange-500",
      text: "Everyone may experience more serious health effects, particularly on the respiratory system.",
    },
    {
      level: "Severe",
      range: "(149 to 213 ppb)",
      color: "bg-red-600",
      text: "Health alert: severe health effects for all; emergency conditions for sensitive groups.",
    },
    {
      level: "Hazardous",
      range: "(213+ ppb)",
      color: "bg-red-800",
      text: "Life-threatening effects for the entire population. Immediate health risks.",
    },
  ],

  "SO₂": [
    {
      level: "Good",
      range: "(0 to 15 ppb)",
      color: "bg-green-500",
      text: "Sulfur dioxide levels are safe. No symptoms expected.",
    },
    {
      level: "Satisfactory",
      range: "(16 to 31 ppb)",
      color: "bg-lime-500",
      text: "Sensitive individuals may feel mild irritation in the eyes or throat.",
    },
    {
      level: "Moderate",
      range: "(31 to 145 ppb)",
      color: "bg-yellow-400",
      text: "Breathing discomfort and coughing likely in sensitive groups.",
    },
    {
      level: "Poor",
      range: "(145 to 305 ppb)",
      color: "bg-orange-500",
      text: "Can cause wheezing and shortness of breath in all individuals.",
    },
    {
      level: "Severe",
      range: "(305 to 610 ppb)",
      color: "bg-red-600",
      text: "Increased risk of respiratory illness. Avoid exposure.",
    },
    {
      level: "Hazardous",
      range: "(610+ ppb)",
      color: "bg-red-800",
      text: "Very high SO2 levels. Serious health risks for all groups.",
    },
  ],
};

export default function AQIScale() {
  const { pollutant } = useParams();
  const [activeTab, setActiveTab] = useState("PM₂.₅");

  useEffect(() => {
    const tabFromParam = TAB_MAP[pollutant?.toLowerCase()];
    if (tabFromParam) {
      setActiveTab(tabFromParam);
    }
  }, [pollutant]);

  return (
    <div className="p-6 max-w-4xl mx-auto border rounded-xl shadow-sm bg-white">
      <motion.h2
        className="text-3xl font-bold text-gray-800"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Air Quality Index (AQI) Scale
      </motion.h2>

      <motion.p
        className="text-sm text-gray-600 mt-2 mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Know about the category of air quality index (AQI) your ambient air falls
        in and what it implies.
      </motion.p>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-gray-200 mb-6">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-2 px-5 rounded-t-lg text-sm font-medium transition-all duration-300 ${
              activeTab === tab
                ? "bg-blue-600 text-white shadow-md"
                : "text-gray-600 bg-gray-100 hover:bg-gray-200"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.3 }}
          className="space-y-5"
        >
          {DATA[activeTab]?.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="p-5 rounded-xl border shadow-sm bg-white hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex items-center mb-2">
                <span
                  className={`w-4 h-4 rounded-full mr-2 ${item.color}`}
                ></span>
                <span className="font-semibold text-gray-800 text-lg">
                  {item.level}
                </span>
                <span className="ml-3 text-sm text-gray-500">
                  {item.range}
                </span>
              </div>
              <p className="text-sm text-gray-700">{item.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
