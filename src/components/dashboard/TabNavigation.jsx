import { Cloud, Sun, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

const TabNavigation = ({ activeTab, onTabChange }) => {
  const tabs = [
    {
      id: "aqi",
      label: "AQI",
      icon: <Cloud className="h-4 w-4" />
    },
    {
      id: "weather",
      label: "Weather",
      icon: <Sun className="h-4 w-4" />
    },
    {
      id: "aqi-forecast",
      label: "6-Day AQI Forecast",
      icon: <TrendingUp className="h-4 w-4" />
    }
  ];

  return (
    <div className="flex space-x-1 bg-muted p-1 rounded-lg mb-6">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={cn(
            "flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200",
            activeTab === tab.id
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground hover:bg-muted/80"
          )}
        >
          {tab.icon}
          <span>{tab.label}</span>
        </button>
      ))}
    </div>
  );
};

export default TabNavigation;
