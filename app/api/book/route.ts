import { NextResponse } from "next/server";
import { prisma } from "../../../prisma/lib1/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { userId, slotId } = body;

    const booking = await prisma.booking.create({
      data: {
        userId,
        slotId,
      },
      include: {
        slot: { include: { provider: true } },
        user: true,
      },
    });

    return NextResponse.json(booking);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to create booking" }, { status: 500 });
  }
}
