import { Router } from "express";
import {
  createBooking,
  getMyBookings,
  getBookingById,
  startTrip,
  completeTrip
} from "../controllers/booking.controller.js";
import { verifyJWT } from "../middlewares/auth.middlewares.js";

const router = Router();

/* ================= BOOKINGS ================= */

// create booking (warehouse)
router.post("/:shipmentId", verifyJWT, createBooking);

// get all bookings (dealer / warehouse)
router.get("/", verifyJWT, getMyBookings);

// get single booking
router.get("/:bookingId", verifyJWT, getBookingById);

// dealer actions
router.patch("/:bookingId/start", verifyJWT, startTrip);
router.patch("/:bookingId/complete", verifyJWT, completeTrip);

export default router;
