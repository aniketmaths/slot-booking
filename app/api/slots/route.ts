import { NextResponse } from "next/server";

export async function GET() {
  const slots = [
    { id: 1, time: "10:00 AM" },
    { id: 2, time: "11:00 AM" },
    { id: 3, time: "12:00 PM" },
  ];
  return NextResponse.json(slots);
}

