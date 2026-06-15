import { NextResponse } from "next/server";
import { prisma } from "../../../prisma/lib1/prisma";

export async function DELETE(req: Request) {
  try {
    const body = await req.json();
    const { bookingId } = body;

    await prisma.booking.delete({
      where: { id: bookingId },
    });

    return NextResponse.json({ message: "Booking cancelled successfully" });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to cancel booking" }, { status: 500 });
  }
}
