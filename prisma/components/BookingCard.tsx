import React from "react";

interface Booking {
  id: string;
  slot: {
    startTime: string;
    endTime: string;
    provider: { name: string };
  };
}

interface BookingCardProps {
  booking: Booking;
  onCancel: (id: string) => void;
  onReschedule?: (id: string) => void;
}

export default function BookingCard({ booking, onCancel, onReschedule }: BookingCardProps) {
  const start = new Date(booking.slot.startTime).toLocaleString();
  const end = new Date(booking.slot.endTime).toLocaleString();

  return (
    <div className="booking-card">
      <p>
        {start} – {end} with <strong>{booking.slot.provider.name}</strong>
      </p>
      <div className="booking-actions">
        <button onClick={() => onCancel(booking.id)}>Cancel</button>
        {onReschedule && (
          <button onClick={() => onReschedule(booking.id)}>Reschedule</button>
        )}
      </div>
    </div>
  );
}
