export default function SlotsPage() {
  // Temporary hardcoded slots — replace with API data later
  const slots = [
    { id: 1, time: "10:00 AM" },
    { id: 2, time: "11:00 AM" },
    { id: 3, time: "12:00 PM" },
    { id: 4, time: "2:00 PM" },
  ];

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6">Available Slots</h2>
      <ul className="space-y-4">
        {slots.map((slot) => (
          <li
            key={slot.id}
            className="p-4 border rounded-lg hover:bg-gray-100 cursor-pointer"
          >
            {slot.time}
          </li>
        ))}
      </ul>
    </div>
  );
}
