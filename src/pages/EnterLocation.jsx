import { useState } from "react";
import { useAqiMutation, useWeatherForecastMutation } from "@/api/useQuery";
import { useAppContext } from "@/context/AppContext";
import { useNavigate } from "react-router-dom";
import AppContext from "../context/AppContext";
import { ClipLoader } from "react-spinners";

// Madhya Pradesh cities list (cleaned for Meteo API)
const cities = [
  "Indore", "Bhopal", "Jabalpur", "Gwalior", "Ujjain", "Sagar", "Dewas",
  "Satna", "Ratlam", "Rewa", "Katni", "Singrauli", "Burhanpur", "Khandwa",
  "Chhindwara", "Bhind", "Morena", "Damoh", "Mandsaur", "Narmadapuram",
  "Vidisha", "Sehore", "Betul", "Shivpuri", "Chhatarpur", "Neemuch", "Seoni",
  "Balaghat", "Raisen", "Rajgarh", "Panna", "Mandla", "Shajapur", "Dhar",
  "Khargone", "Barwani", "Sidhi", "Umaria", "Dindori", "Anuppur", "Ashoknagar",
  "Guna", "Alirajpur", "Jhabua", "Sheopur", "Harda", "Narsinghpur", "Tikamgarh",
  "Maihar", "Nagda", "Itarsi", "Pipariya", "Shahdol", "Ambah", "Gadarwara",
  "Sanawad", "Badnagar", "Sendhwa", "Shujalpur", "Mhow", "Sarangpur", "Mahidpur",
  "Biaora", "Jaora", "Basoda", "Kolaras", "Karera", "Porsa", "Lahar", "Nowgong",
  "Kukshi", "Mandideep", "Birsinghpur", "Bargi", "Dabra", "Bhitarwar", "Kolar",
  "Multai", "Waraseoni", "Patan", "Bhedaghat", "Nainpur", "Pandhurna", "Sausar",
  "Parasia", "Amarwara", "Lakhnadon", "Junnardeo", "Chhota Malhera", "Pithampur",
  "Barwah", "Tonk Khurd", "Manawar", "Khilchipur", "Khategaon"
];

const EnterLocation = () => {
  const navigate = useNavigate();
  const { setAqiData, setWeatherData } = useAppContext(AppContext);
  const [userCity, setUserCity] = useState("");

  const aqiMutation = useAqiMutation();
  const weatherMutation = useWeatherForecastMutation();

  const isLoading = aqiMutation.isPending || weatherMutation.isPending;

  const handleClick = async (e) => {
    e.preventDefault();
    if (!userCity) {
      alert("Please select a city");
      return;
    }
    try {
      const aqiData = await aqiMutation.mutateAsync(userCity);
      const weatherData = await weatherMutation.mutateAsync(userCity);
      setAqiData(aqiData);
      setWeatherData(weatherData);
      localStorage.setItem("aqiData", JSON.stringify(aqiData));
      localStorage.setItem("weatherData", JSON.stringify(weatherData));
      localStorage.setItem("userCity", userCity);
      setUserCity("");
      navigate("/");
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-blue-200 px-4">
      <div className="bg-white shadow-2xl rounded-2xl p-8 max-w-md w-full text-center space-y-6 border border-blue-300">
        <h1 className="text-2xl font-bold text-blue-700">Select Your Current City</h1>
        <p className="text-sm text-gray-600">
          Please select your current city to personalize your experience.
        </p>
        <form className="space-y-4" onSubmit={handleClick}>
          {/* Dropdown instead of ShadCN Select */}
          <select
            value={userCity}
            onChange={(e) => setUserCity(e.target.value)}
            className="w-full px-4 py-2 rounded-md border border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
          >
            <option value="">-- Select City --</option>
            {cities.map((city, index) => (
              <option key={index} value={city}>
                {city}
              </option>
            ))}
          </select>

          {/* Submit button */}
          <button
            type="submit"
            disabled={!userCity || isLoading}
            className={`w-full py-2 rounded-md font-medium flex items-center justify-center transition 
              ${
                !userCity || isLoading
                  ? "bg-gray-400 cursor-not-allowed text-white"
                  : "bg-blue-600 hover:bg-blue-700 text-white"
              }`}
          >
            {isLoading ? <ClipLoader color="#ffffff" size={20} /> : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EnterLocation;
