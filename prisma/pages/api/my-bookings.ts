import type { NextApiRequest, NextApiResponse } from "next";
import { getServerSession } from "next-auth";
import { authOptions } from "./auth/[...nextauth]";
import { prisma } from "../../lib/prisma";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const session = await getServerSession(req, res, authOptions);

  if (!session || !session.user || !("id" in session.user)) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  try {
    const bookings = await prisma.booking.findMany({
      where: { userId: (session.user as { id: string }).id },
      include: { slot: { include: { provider: true } } },
    });

    res.status(200).json(bookings);
  } catch (error) {
    res.status(400).json({ error: "Unable to fetch bookings" });
  }
}
