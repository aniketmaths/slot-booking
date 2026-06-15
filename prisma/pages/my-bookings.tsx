import { useEffect, useState } from "react";
import BookingCard from "../components/BookingCard";

interface Booking {
  id: string;
  slot: {
    startTime: string;
    endTime: string;
    provider: { name: string };
  };
}

export default function MyBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);

  // Load bookings
  useEffect(() => {
    fetch("/api/my-bookings")
      .then(res => res.json())
      .then(setBookings)
      .catch(() => setBookings([]));
  }, []);

  // Cancel handler
  const handleCancel = async (id: string) => {
    await fetch("/api/cancel", {
      method: "POST",
      body: JSON.stringify({ bookingId: id }),
    });
    // Refresh list
    setBookings(bookings.filter(b => b.id !== id));
  };

  // Reschedule handler (placeholder)
  const handleReschedule = async (id: string) => {
    console.log("Reschedule booking", id);
    // You could open a modal or redirect to slots page
  };

  return (
    <div>
      <h1>My Bookings</h1>
      {bookings.length === 0 && <p>No bookings yet.</p>}
      {bookings.map(b => (
        <BookingCard
          key={b.id}
          booking={b}
          onCancel={handleCancel}
          onReschedule={handleReschedule}
        />
      ))}
    </div>
  );
}
