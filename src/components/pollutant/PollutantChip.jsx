import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

const PollutantChip = ({ pollutant, isActive = false, href }) => {
  return (
    <Link to={href}>
      <div
        className={cn(
          "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:scale-105",
          isActive
            ? "bg-primary text-primary-foreground shadow-md"
            : "bg-muted text-muted-foreground hover:bg-muted/80"
        )}
      >
        {pollutant}
      </div>
    </Link>
  );
};

export default PollutantChip;
