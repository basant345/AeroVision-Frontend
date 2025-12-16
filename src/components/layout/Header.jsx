import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useContext, useState } from "react";
import AppContext from "@/context/AppContext";
import { useAqiMutation, useWeatherForecastMutation } from "@/api/useQuery";
import { toast } from "sonner";
import { Link } from "react-router-dom";
import { fetchStationAqiUtil } from "../utils/fecthStationsAqi";
import { useMultipleStationsAqiMutation } from "@/api/useQuery";

// Cities list (MP cities)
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

const Header = () => {
  const { setLoading, setAqiData, setWeatherData } = useContext(AppContext);
  const [city, setCity] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const aqiMutation = useAqiMutation();
  const weatherMutation = useWeatherForecastMutation();
  const multipleStationsAqi = useMultipleStationsAqiMutation();
  const isLoading = aqiMutation.isPending || weatherMutation.isPending;

  // Handle input change and filter suggestions
  const handleInputChange = (e) => {
    const val = e.target.value;
    setCity(val);

    if (val.trim() === "") {
      setSuggestions([]);
    } else {
      const filtered = cities.filter((c) =>
        c.toLowerCase().includes(val.toLowerCase())
      );
      setSuggestions(filtered);
    }
  };

  const handleSelectCity = (c) => {
    setCity(c);
    setSuggestions([]); // hide dropdown
  };

  const handleClick = async () => {
    if (city.trim() === "") {
      toast.error("Please enter a city name");
      return;
    }

    if (!cities.includes(city)) {
      toast.error("Please enter city inside MP");
      return;
    }

    setLoading(true);
    try {
      await fetchStationAqiUtil(
        city,
        multipleStationsAqi.mutateAsync
      );

      const aqiData = await aqiMutation.mutateAsync(city);
      const weatherData = await weatherMutation.mutateAsync(city);

      setAqiData(aqiData);
      setWeatherData(weatherData);

      localStorage.setItem("aqiData", JSON.stringify(aqiData));
      localStorage.setItem("weatherData", JSON.stringify(weatherData));
      localStorage.setItem("lastSearchedCity", city);

      toast.success(`Data fetched for ${city}`);
      setCity("");
    } catch (err) {
      toast.error("Failed to fetch data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <header className="bg-card border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-primary">
              <Link to="/">AeroVision</Link>
            </div>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-md mx-8 relative">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search any MP City"
                className="pl-10 pr-24"
                value={city}
                onChange={handleInputChange}
                disabled={isLoading}
              />
              <Button
                onClick={handleClick}
                size="sm"
                disabled={isLoading}
                className={`absolute right-1 top-1/2 transform -translate-y-1/2 ${isLoading ? "opacity-60 cursor-not-allowed" : ""
                  }`}
              >
                {isLoading ? "Loading..." : "Search"}
              </Button>
            </div>

            {/* Suggestions dropdown */}
            {suggestions.length > 0 && (
              <div className="absolute bg-white border border-gray-300 rounded-md mt-1 w-full max-h-48 overflow-y-auto shadow-lg z-50">
                {suggestions.map((c, i) => (
                  <div
                    key={i}
                    onClick={() => handleSelectCity(c)}
                    className="px-3 py-2 cursor-pointer hover:bg-gray-100"
                  >
                    {c}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right side */}
          <div className="flex font-bold items-center space-x-4">
            <Link to="/about" className="text-sm">
              About Us
            </Link>
            <Button variant="ghost" className="text-sm font-bold">
              <Link to="/contact">Contact Us</Link>
            </Button>
            <Button variant="ghost" className="text-sm font-bold">
              Help
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
