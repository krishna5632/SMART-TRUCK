import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "../../utils/axios";

const ShipmentDetails = () => {
	const { id } = useParams();
	const [shipment, setShipment] = useState(null);

	useEffect(() => {
		const load = async () => {
			try {
				const res = await axios.get(`/shipments/${id}`);
				if (res?.data?.data) {
					setShipment(res.data.data);
					return;
				}
			} catch (err) {
				// ignore, use dummy
			}

			// Dummy fallback
			setShipment({
				_id: id,
				origin: "MUMBAI",
				destination: "DELHI",
				weight: 1200,
				volume: 8.5,
				boxes: 60,
				deadline: "2025-12-28",
				status: "PENDING",
				details: "This is a sample shipment used for development UI."
			});
		};

		load();
	}, [id]);

	if (!shipment) return <p className="text-sm text-gray-500">Loading shipment...</p>;

	return (
		<div className="space-y-4">
			<h1 className="text-2xl font-semibold">Shipment #{shipment._id}</h1>

			<div className="bg-white border rounded-lg p-4">
				<p><strong>Origin:</strong> {shipment.origin}</p>
				<p><strong>Destination:</strong> {shipment.destination}</p>
				<p><strong>Weight:</strong> {shipment.weight} kg</p>
				<p><strong>Volume:</strong> {shipment.volume} m³</p>
				<p><strong>Boxes:</strong> {shipment.boxes}</p>
				<p><strong>Deadline:</strong> {new Date(shipment.deadline).toLocaleDateString()}</p>
				<p><strong>Status:</strong> {shipment.status}</p>
				<p className="mt-2 text-sm text-gray-600">{shipment.details}</p>
			</div>
		</div>
	);
};

export default ShipmentDetails;
