import { Pencil, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "../../utils/axios";

const statusStyles = {
  PENDING: "bg-yellow-100 text-yellow-700",
  BOOKED: "bg-green-100 text-green-700",
  IN_TRANSIT: "bg-purple-100 text-purple-700",
  DELIVERED: "bg-gray-200 text-gray-700"
};

const ShipmentCard = ({ shipment, onDeleted, onEdit, onView }) => {
  const navigate = useNavigate();
  const { _id, destination, status, weight, volume, boxes } = shipment;

  const handleDelete = async () => {
    if (!window.confirm("Delete this shipment?")) return;
    await axios.delete(`/shipments/shipment/${_id}`);
    onDeleted(_id);
  };

  return (
    <div className="bg-white rounded-2xl border shadow-sm p-5 flex flex-col justify-between">

      {/* HEADER */}
      <div className="flex justify-between mb-4">
        <div>
          <p className="text-xs text-gray-400">Shipment ID</p>
          <h3 className="font-semibold text-sm">{_id.slice(0, 8)}...</h3>
        </div>

        <span className={`px-3 py-1 rounded-full text-xs ${statusStyles[status]}`}>
          {status.replace("_", " ")}
        </span>
      </div>

      {/* BODY */}
      <div className="space-y-2 text-sm">
        <p>Destination: {destination}</p>
        <p>Weight: {weight} kg</p>
        <p>Volume: {volume} m³</p>
        <p>Boxes: {boxes}</p>
      </div>

      {/* FOOTER */}
      <div className="pt-4 border-t flex justify-between items-center">

        <button
          onClick={() => onView(shipment)}
          className="text-blue-600 text-sm hover:underline"
        >
          View Details →
        </button>

        {/* 🔥 ALWAYS OPTIMIZE */}
        {status !== "BOOKED" && status !== "DELIVERED" && (
          <button
            onClick={() => navigate(`/warehouse/optimize/${_id}`)}
            className="px-3 py-1.5 bg-blue-600 text-white rounded-md text-xs hover:bg-blue-700"
          >
            Re-Optimize
          </button>
        )}
      </div>
    </div>
  );
};

export default ShipmentCard;
