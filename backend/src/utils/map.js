import axios from "axios";

export const getDistanceKm = async (origin, destination) => {
  const url = "https://maps.googleapis.com/maps/api/distancematrix/json";

  const res = await axios.get(url, {
    params: {
      origins: origin,
      destinations: destination,
      units: "metric",
      key: process.env.GOOGLE_MAPS_API_KEY
    }
  });

  const element = res.data.rows[0].elements[0];

  if (!element || element.status !== "OK") {
    throw new Error("Distance not found");
  }

  return element.distance.value / 1000;
};
