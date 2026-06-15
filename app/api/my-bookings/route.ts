import { NextResponse } from "next/server";
import { prisma } from "../../../prisma/lib1/prisma";// adjust path if needed

export async function GET() {
  try {
    const bookings = await prisma.booking.findMany({
      include: {
        slot: { include: { provider: true } },
        user: true,
      },
    });
    return NextResponse.json(bookings);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to fetch bookings" },
      { status: 500 }
    );
  }
}
