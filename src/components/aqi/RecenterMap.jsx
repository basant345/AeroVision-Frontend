import { useMap } from "react-leaflet";
import { useEffect } from "react";

export function RecenterMap({ lat, lon }) {
  const map = useMap();

  useEffect(() => {
    if (lat && lon) {
      map.flyTo([lat, lon], 11); // Smooth animated zoom to city
    }
  }, [lat, lon, map]);

  return null;
}
