export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen">
      <h2 className="text-4xl font-bold mb-6">Welcome to Slot Booking</h2>
      <p className="text-lg mb-8">
        Book your slots easily and manage your appointments.
      </p>
      <div className="flex gap-4">
        <a
          href="/slots"
          className="px-6 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
        >
          View Slots
        </a>
        <a
          href="/my-bookings"
          className="px-6 py-3 rounded-lg bg-green-600 text-white hover:bg-green-700"
        >
          My Bookings
        </a>
      </div>
    </main>
  );
}
