import { ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";

// Molecular weights using subscript-form keys
const molecularWeights = {
  'O₃': 48.00,
  'CO': 28.01,
  'SO₂': 64.06,
  'NO₂': 46.01,
};

// Conversion function
const convertToPPB = (shortName, value) => {
  const mw = molecularWeights[shortName];
  if (!mw) return value; // PM10, PM2.5 etc. stay the same
  const ppb = (value * 24.45) / mw;
  return parseFloat(ppb.toFixed(2));
};

const PollutantCard = ({ 
  name, 
  shortName, 
  value, 
  unit, 
  icon, 
  color, 
  href 
}) => {
  const isGas = Object.keys(molecularWeights).includes(shortName);
  const displayValue = isGas ? convertToPPB(shortName, value) : value;
  const displayUnit = isGas ? "ppb" : unit;

  return (
    <Link to={href}>
      <Card className="transition-all duration-200 hover:shadow-md hover:scale-105 cursor-pointer">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className={`p-3 rounded-lg bg-${color}/10`}>
                <img 
                  src={icon} 
                  alt={shortName}
                  className="h-8 w-8"
                />
              </div>
              <div>
                <div className="font-medium text-foreground">{name}</div>
                <div className="text-sm text-muted-foreground">({shortName})</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="text-right">
                <div className="text-2xl font-bold text-foreground">{displayValue}</div>
                <div className="text-sm text-muted-foreground">{displayUnit}</div>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default PollutantCard;
