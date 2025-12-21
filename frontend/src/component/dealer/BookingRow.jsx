const BookingRow = ({ booking }) => {
  return (
    <tr className="border-b text-sm">
      <td className="px-3 py-2">{booking._id.slice(-6)}</td>
      <td className="px-3 py-2">{booking.truckId?.truckNumber}</td>
      <td className="px-3 py-2">{booking.bookingType}</td>
      <td className="px-3 py-2">{booking.shipments.length}</td>
      <td className="px-3 py-2">{booking.utilizationPercent.toFixed(1)}%</td>
      <td className="px-3 py-2 font-medium">{booking.status}</td>
    </tr>
  );
};

export default BookingRow;
