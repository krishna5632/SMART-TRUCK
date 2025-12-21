import { useEffect, useState } from "react";
import BookingRow from "../../component/dealer/BookingRow";
import axios from "../../utils/axios";

const Bookings = () => {
  const [bookings, setBookings] = useState([]);

  const dummyBookings = [
    {
      _id: "bkg_201",
      bookingType: "FULL_TRUCK",
      status: "OPEN",
      truckId: { truckNumber: "DL-01-AB-1234" },
      shipments: [{ destination: "DELHI", volume: 8.5 }],
      utilizationPercent: 75
    },
    {
      _id: "bkg_202",
      bookingType: "POOLING",
      status: "IN_TRANSIT",
      truckId: { truckNumber: "MH-02-CD-5678" },
      shipments: [{ destination: "MUMBAI", volume: 6.2 }],
      utilizationPercent: 82
    }
  ];

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axios.get("/dealer/bookings");
        if (res?.data?.data?.length) setBookings(res.data.data);
        else setBookings(dummyBookings);
      } catch (err) {
        setBookings(dummyBookings);
      }
    };
    fetchBookings();
  }, []);

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Bookings</h1>

      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-100 text-sm">
            <tr>
              <th className="px-3 py-2">ID</th>
              <th className="px-3 py-2">Truck</th>
              <th className="px-3 py-2">Type</th>
              <th className="px-3 py-2">Shipments</th>
              <th className="px-3 py-2">Utilization</th>
              <th className="px-3 py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map(b => (
              <BookingRow key={b._id} booking={b} />
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Bookings;
