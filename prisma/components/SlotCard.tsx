import React from "react";

interface Slot {
  id: string;
  startTime: string;
  endTime: string;
  provider?: { name: string };
}

interface SlotCardProps {
  slot: Slot;
  onBook: (slotId: string) => void;
}

export default function SlotCard({ slot, onBook }: SlotCardProps) {
  return (
    <div className="slot-card">
      <p>
        {new Date(slot.startTime).toLocaleString()} –{" "}
        {new Date(slot.endTime).toLocaleString()}
        {slot.provider && ` with ${slot.provider.name}`}
      </p>
      <button onClick={() => onBook(slot.id)}>Book</button>
    </div>
  );
}
