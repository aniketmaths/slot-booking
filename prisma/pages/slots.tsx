import { useEffect, useState } from "react";
import SlotCard from "../components/SlotCard";

interface Slot {
  id: string;
  startTime: string;
  endTime: string;
  provider: { name: string };
}

export default function Slots() {
  const [slots, setSlots] = useState<Slot[]>([]);
  const [loading, setLoading] = useState(true);

  // Load slots
  useEffect(() => {
    fetch("/api/slots?page=1&pageSize=10")
      .then(res => res.json())
      .then(data => {
        setSlots(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Book handler
  const handleBook = async (slotId: string) => {
    const res = await fetch("/api/book", {
      method: "POST",
      body: JSON.stringify({ slotId }),
    });

    if (res.ok) {
      // Remove booked slot from list
      setSlots(slots.filter(s => s.id !== slotId));
    } else {
      alert("Slot already booked or unavailable");
    }
  };

  if (loading) return <p>Loading slots...</p>;

  return (
    <div>
      <h1>Available Slots</h1>
      {slots.length === 0 && <p>No slots available.</p>}
      {slots.map(slot => (
        <SlotCard key={slot.id} slot={slot} onBook={handleBook} />
      ))}
    </div>
  );
}
