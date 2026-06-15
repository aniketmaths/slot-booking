import type { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "../../lib/prisma";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { page = "1", pageSize = "10" } = req.query;

  try {
    const slots = await prisma.slot.findMany({
      where: { booking: null }, // only show unbooked slots
      skip: (Number(page) - 1) * Number(pageSize),
      take: Number(pageSize),
      include: { provider: true },
      orderBy: { startTime: "asc" },
    });

    res.status(200).json(slots);
  } catch (error) {
    res.status(400).json({ error: "Unable to fetch slots" });
  }
}
