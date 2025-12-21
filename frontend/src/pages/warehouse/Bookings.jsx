import { useEffect, useState } from "react";
import axios from "../../utils/axios";
import BookingCard from "../../component/warehouse/BookingCard";

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("ALL");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axios.get("/bookings");
        setBookings(res.data.data);
      } catch (err) {
        console.error("Failed to fetch bookings", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const filteredBookings = bookings.filter((b) => {
    const matchSearch =
      b._id.toLowerCase().includes(search.toLowerCase()) ||
      b.truckId?.truckNumber?.toLowerCase().includes(search.toLowerCase()) ||
      b.dealerId?.name?.toLowerCase().includes(search.toLowerCase());

    const matchType = type === "ALL" || b.bookingType === type;

    return matchSearch && matchType;
  });

  if (loading) {
    return <p className="text-gray-500">Loading bookings...</p>;
  }

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          My Bookings
        </h1>
        <p className="text-sm text-gray-500">
          Track and manage all truck bookings
        </p>
      </div>

      {/* FILTER BAR */}
      <div className="bg-white border rounded-xl p-4 flex flex-wrap gap-4">
        <input
          type="text"
          placeholder="Search booking, dealer, truck"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-72 px-4 py-2 border rounded-lg text-sm"
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="px-4 py-2 border rounded-lg text-sm"
        >
          <option value="ALL">All Types</option>
          <option value="FULL_TRUCK">Full Truck</option>
          <option value="POOLING">Pooled</option>
        </select>
      </div>

      {/* GRID */}
      {filteredBookings.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBookings.map((booking) => (
            <BookingCard key={booking._id} booking={booking} />
          ))}
        </div>
      ) : (
        <p className="text-center text-sm text-gray-500 py-10">
          No bookings found
        </p>
      )}
    </div>
  );
};

export default Bookings;
