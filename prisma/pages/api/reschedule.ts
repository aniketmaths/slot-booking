import type { NextApiRequest, NextApiResponse } from "next";
import { getServerSession } from "next-auth";
import { authOptions } from "./auth/[...nextauth]";
import { prisma } from "../../lib/prisma";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const session = await getServerSession(req, res, authOptions);

  if (!session || !session.user || !("id" in session.user)) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const { bookingId, newSlotId } = JSON.parse(req.body);

  try {
    const updated = await prisma.booking.update({
      where: { id: bookingId },
      data: { slotId: newSlotId },
      include: { slot: { include: { provider: true } } },
    });

    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ error: "New slot unavailable or invalid" });
  }
}
