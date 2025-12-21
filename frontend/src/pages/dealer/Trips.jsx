import { useEffect, useState } from "react";
import TripCard from "../../component/dealer/TripCard.jsx";
import axios from "../../utils/axios";

const Trips = () => {
  const [bookings, setBookings] = useState([]);

  const dummyBookings = [
    {
      _id: "bkg_201",
      status: "OPEN",
      truckId: { truckNumber: "DL-01-AB-1234" },
      shipments: [{ destination: "DELHI", volume: 8.5 }]
    },
    {
      _id: "bkg_202",
      status: "IN_TRANSIT",
      truckId: { truckNumber: "MH-02-CD-5678" },
      shipments: [{ destination: "MUMBAI", volume: 6.2 }]
    }
  ];

  const fetchTrips = async () => {
    try {
      const res = await axios.get("/dealer/bookings");
      setBookings(
        (res?.data?.data || dummyBookings).filter(
          (b) => b.status === "OPEN" || b.status === "IN_TRANSIT"
        )
      );
    } catch (err) {
      setBookings(dummyBookings.filter(b => b.status === "OPEN" || b.status === "IN_TRANSIT"));
    }
  };

  useEffect(() => {
    fetchTrips();
  }, []);

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Trips</h1>

      <div className="grid md:grid-cols-2 gap-6">
        {bookings.map(b => (
          <TripCard key={b._id} booking={b} onUpdate={fetchTrips} />
        ))}
      </div>
    </>
  );
};

export default Trips;
