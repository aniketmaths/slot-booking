export default function MyBookingsPage() {
  const bookings = [
    { id: 1, time: "10:00 AM", status: "Confirmed" },
    { id: 2, time: "12:00 PM", status: "Pending" },
  ];

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6">My Bookings</h2>
      <ul className="space-y-4">
        {bookings.map((booking) => (
          <li
            key={booking.id}
            className="p-4 border rounded-lg bg-green-50"
          >
            {booking.time} — {booking.status}
          </li>
        ))}
      </ul>
    </div>
  );
}
