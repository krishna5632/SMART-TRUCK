import axios from "../../utils/axios";

const TripCard = ({ booking, onUpdate }) => {
  const startTrip = async () => {
    await axios.post(`/bookings/${booking._id}/start`);
    onUpdate();
  };

  const completeTrip = async () => {
    await axios.post(`/bookings/${booking._id}/complete`);
    onUpdate();
  };

  return (
    <div className="bg-white p-5 rounded shadow space-y-3">
      <h3 className="font-semibold">
        Truck: {booking.truckId?.truckNumber}
      </h3>

      <p>Status: <span className="font-medium">{booking.status}</span></p>
      <p>Shipments: {booking.shipments.length}</p>

      <div className="flex gap-3">
        {booking.status === "OPEN" && (
          <button
            onClick={startTrip}
            className="bg-blue-600 text-white px-4 py-1 rounded"
          >
            Start Trip
          </button>
        )}

        {booking.status === "IN_TRANSIT" && (
          <button
            onClick={completeTrip}
            className="bg-green-600 text-white px-4 py-1 rounded"
          >
            Complete Trip
          </button>
        )}
      </div>
    </div>
  );
};

export default TripCard;
