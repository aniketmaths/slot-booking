import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const provider = await prisma.provider.create({
    data: {
      name: "Dr. Smith",
      timezone: "America/New_York",
      slots: {
        create: [
          {
            startTime: new Date("2026-06-15T14:00:00Z"),
            endTime: new Date("2026-06-15T14:30:00Z"),
          },
        ],
      },
    },
  });

  const user = await prisma.user.create({
    data: {
      email: "test@example.com",
      name: "Test User",
      timezone: "Asia/Kolkata",
    },
  });

  // Create a booking for that user and slot
  await prisma.booking.create({
    data: {
      userId: user.id,
      slotId: provider.slots[0].id, // link to the first slot
    },
  });

  console.log("Seeded provider, user, and booking!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
